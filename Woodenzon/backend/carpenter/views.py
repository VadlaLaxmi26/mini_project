from rest_framework import generics, permissions, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from django.db.models import Q, Sum, F
from django.shortcuts import get_object_or_404
from django.utils import timezone
from .models import Product, ProductImage, ProductHistory, InventoryItem, Message, Notification
from .serializers import (
    ProductSerializer, ProductImageSerializer, ProductHistorySerializer,
    InventoryItemSerializer, MessageSerializer, NotificationSerializer, UserMinimalSerializer
)
from django.contrib.auth import get_user_model

User = get_user_model()


class IsCarpenterPermission(permissions.BasePermission):
    """
    Check if the user is authenticated and has a 'carpenter' role.
    """
    def has_permission(self, request, view):
        return request.user and request.user.is_authenticated and request.user.role == 'carpenter'


# ==================== PRODUCT VIEWS ====================

class ProductListCreateView(generics.ListCreateAPIView):
    serializer_class = ProductSerializer
    permission_classes = [IsCarpenterPermission]

    def get_queryset(self):
        queryset = Product.objects.filter(carpenter=self.request.user)
        category = self.request.query_params.get('category')
        status_param = self.request.query_params.get('status')
        search = self.request.query_params.get('search')

        if category:
            queryset = queryset.filter(category=category)
        if status_param:
            queryset = queryset.filter(status=status_param)
        if search:
            queryset = queryset.filter(
                Q(name__icontains=search) | Q(description__icontains=search)
            )
        return queryset

    def perform_create(self, serializer):
        product = serializer.save(carpenter=self.request.user)
        # Log to ProductHistory
        ProductHistory.objects.create(
            product=product,
            action='created',
            details=f"Product '{product.name}' was created.",
            new_value=serializer.data,
            performed_by=self.request.user
        )
        # Save uploaded images
        uploaded_images = self.request.FILES.getlist('uploaded_images')
        for i, img in enumerate(uploaded_images):
            ProductImage.objects.create(
                product=product,
                image=img,
                is_primary=(i == 0)
            )


class ProductDetailUpdateDeleteView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = ProductSerializer
    permission_classes = [IsCarpenterPermission]

    def get_queryset(self):
        return Product.objects.filter(carpenter=self.request.user)

    def perform_update(self, serializer):
        old_product = self.get_object()
        old_data = ProductSerializer(old_product).data
        product = serializer.save()
        # Log to ProductHistory
        ProductHistory.objects.create(
            product=product,
            action='updated',
            details=f"Product '{product.name}' was updated.",
            old_value=old_data,
            new_value=serializer.data,
            performed_by=self.request.user
        )
        # Save newly uploaded images if any
        uploaded_images = self.request.FILES.getlist('uploaded_images')
        if uploaded_images:
            has_primary = ProductImage.objects.filter(product=product, is_primary=True).exists()
            for i, img in enumerate(uploaded_images):
                ProductImage.objects.create(
                    product=product,
                    image=img,
                    is_primary=(not has_primary and i == 0)
                )

    def perform_destroy(self, instance):
        # Create history record before deletion if model cascade allows it, 
        # or delete after recording. Let's record action.
        ProductHistory.objects.create(
            product=instance,
            action='archived',
            details=f"Product '{instance.name}' was deleted/archived.",
            old_value=ProductSerializer(instance).data,
            performed_by=self.request.user
        )
        instance.delete()


# ==================== PRODUCT HISTORY VIEWS ====================

class ProductHistoryListView(generics.ListAPIView):
    serializer_class = ProductHistorySerializer
    permission_classes = [IsCarpenterPermission]

    def get_queryset(self):
        queryset = ProductHistory.objects.filter(product__carpenter=self.request.user)
        product_id = self.request.query_params.get('product')
        action = self.request.query_params.get('action')

        if product_id:
            queryset = queryset.filter(product_id=product_id)
        if action:
            queryset = queryset.filter(action=action)
        return queryset


# ==================== INVENTORY VIEWS ====================

class InventoryListCreateView(generics.ListCreateAPIView):
    serializer_class = InventoryItemSerializer
    permission_classes = [IsCarpenterPermission]

    def get_queryset(self):
        queryset = InventoryItem.objects.filter(carpenter=self.request.user)
        filter_param = self.request.query_params.get('filter')
        # Filter options: 'low', 'out', 'ok'
        if filter_param == 'low':
            # Less than or equal to min_stock but greater than 0
            queryset = queryset.filter(quantity__lte=F('min_stock'), quantity__gt=0)
        elif filter_param == 'out':
            queryset = queryset.filter(quantity=0)
        elif filter_param == 'ok':
            queryset = queryset.filter(quantity__gt=F('min_stock'))
        return queryset

    def perform_create(self, serializer):
        serializer.save(carpenter=self.request.user)


class InventoryDetailUpdateDeleteView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = InventoryItemSerializer
    permission_classes = [IsCarpenterPermission]

    def get_queryset(self):
        return InventoryItem.objects.filter(carpenter=self.request.user)


# ==================== MESSAGES VIEWS ====================

class ChatContactsListView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user
        # Find all users who sent messages to this user or received messages from this user
        sent_receivers = Message.objects.filter(sender=user).values_list('receiver', flat=True)
        received_senders = Message.objects.filter(receiver=user).values_list('sender', flat=True)
        
        contact_ids = set(list(sent_receivers) + list(received_senders))
        
        # Include all other users based on role as messaging options
        if user.role == 'carpenter':
            other_users = User.objects.filter(role='customer')
        elif user.role == 'customer':
            other_users = User.objects.filter(role='carpenter')
        else:
            other_users = User.objects.all().exclude(id=user.id)
            
        contact_ids.update(other_users.values_list('id', flat=True))
        
        contacts = User.objects.filter(id__in=contact_ids).exclude(id=user.id)
        
        contact_list = []
        for contact in contacts:
            # Find last message
            last_msg = Message.objects.filter(
                (Q(sender=user) & Q(receiver=contact)) | 
                (Q(sender=contact) & Q(receiver=user))
            ).order_by('-created_at').first()
            
            unread_count = Message.objects.filter(
                sender=contact, receiver=user, is_read=False
            ).count()
            
            contact_list.append({
                'id': contact.id,
                'name': f"{contact.first_name} {contact.last_name}".strip() or contact.username,
                'username': contact.username,
                'avatar': (contact.first_name[:1] + contact.last_name[:1]).upper() if contact.first_name and contact.last_name else contact.username[:2].upper(),
                'lastMsg': last_msg.content if last_msg else 'Start a new conversation',
                'time': last_msg.created_at.strftime('%I:%M %p') if last_msg else '',
                'unread': unread_count,
                'online': True # Placeholder logic for online/offline status
            })
            
        return Response(contact_list, status=status.HTTP_200_OK)


class MessageHistoryView(generics.ListAPIView):
    serializer_class = MessageSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        contact_id = self.kwargs.get('contact_id')
        # Mark all messages from this contact as read
        Message.objects.filter(sender_id=contact_id, receiver=user, is_read=False).update(is_read=True)
        
        return Message.objects.filter(
            (Q(sender=user) & Q(receiver_id=contact_id)) | 
            (Q(sender_id=contact_id) & Q(receiver=user))
        ).order_by('created_at')


class SendMessageView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        receiver_id = request.data.get('receiver')
        content = request.data.get('content', '').strip()

        if not receiver_id:
            return Response({'error': 'receiver is required'}, status=status.HTTP_400_BAD_REQUEST)
        if not content:
            return Response({'error': 'content cannot be empty'}, status=status.HTTP_400_BAD_REQUEST)

        receiver = get_object_or_404(User, pk=receiver_id)

        msg = Message.objects.create(
            sender=request.user,
            receiver=receiver,
            content=content
        )

        # Create a notification for the receiver
        Notification.objects.create(
            user=receiver,
            type='message',
            title=f"New message from {request.user.first_name or request.user.username}",
            message=content[:100],
            action_url=f"/messages?chat={request.user.id}"
        )

        return Response(MessageSerializer(msg).data, status=status.HTTP_201_CREATED)


# ==================== NOTIFICATIONS VIEWS ====================

class NotificationListView(generics.ListAPIView):
    serializer_class = NotificationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Notification.objects.filter(user=self.request.user)


class NotificationMarkReadView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, pk):
        notification = get_object_or_404(Notification, pk=pk, user=request.user)
        notification.is_read = True
        notification.save()
        return Response({'success': True, 'message': 'Notification marked as read'}, status=status.HTTP_200_OK)


class NotificationMarkAllReadView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        Notification.objects.filter(user=request.user, is_read=False).update(is_read=True)
        return Response({'success': True, 'message': 'All notifications marked as read'}, status=status.HTTP_200_OK)


class NotificationDeleteView(generics.DestroyAPIView):
    serializer_class = NotificationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Notification.objects.filter(user=self.request.user)


# ==================== DASHBOARD STATS VIEW ====================

class CarpenterDashboardStatsView(APIView):
    """Aggregated KPI stats for the carpenter dashboard home page."""
    permission_classes = [IsCarpenterPermission]

    def get(self, request):
        from bookings.models import Booking, Review
        from payments.models import Payment, Earning
        from users.models import CarpenterProfile

        user = request.user

        # Bookings stats
        bookings = Booking.objects.filter(carpenter=user)
        total_bookings = bookings.count()
        active_jobs = bookings.filter(status='in_progress').count()
        pending_orders = bookings.filter(status='pending').count()
        completed_jobs = bookings.filter(status='completed').count()

        # Earnings
        earnings_qs = Earning.objects.filter(carpenter=user)
        total_earnings = float(earnings_qs.aggregate(total=Sum('net_amount'))['total'] or 0)

        now = timezone.now()
        start_of_month = now.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
        this_month_earnings = float(
            earnings_qs.filter(created_at__gte=start_of_month).aggregate(total=Sum('net_amount'))['total'] or 0
        )

        # Products count
        product_count = Product.objects.filter(carpenter=user).exclude(status='archived').count()

        # Rating
        avg_rating = 0.0
        total_reviews = 0
        try:
            profile = CarpenterProfile.objects.get(user=user)
            avg_rating = float(profile.rating)
            total_reviews = profile.total_reviews
        except CarpenterProfile.DoesNotExist:
            pass

        # Recent bookings (for the table)
        recent_bookings = bookings.order_by('-created_at')[:6]
        recent_data = []
        for b in recent_bookings:
            recent_data.append({
                'id': b.id,
                'service_name': b.service_name,
                'customer_name': b.customer.get_full_name() or b.customer.username,
                'status': b.status,
                'date': str(b.scheduled_date),
                'amount': float(b.price),
            })

        # Monthly revenue for chart (last 6 months)
        monthly_revenue = []
        monthly_labels = []
        for i in range(5, -1, -1):
            month_start = (now.replace(day=1) - timezone.timedelta(days=i * 30)).replace(day=1, hour=0, minute=0, second=0, microsecond=0)
            if month_start.month == 12:
                month_end = month_start.replace(year=month_start.year + 1, month=1)
            else:
                month_end = month_start.replace(month=month_start.month + 1)
            rev = float(
                earnings_qs.filter(created_at__gte=month_start, created_at__lt=month_end)
                .aggregate(total=Sum('net_amount'))['total'] or 0
            )
            monthly_revenue.append(rev)
            monthly_labels.append(month_start.strftime('%b'))

        # Weekly orders for chart (last 7 days)
        weekly_orders = []
        weekly_labels = []
        for i in range(6, -1, -1):
            day = now.date() - timezone.timedelta(days=i)
            count = bookings.filter(created_at__date=day).count()
            weekly_orders.append(count)
            weekly_labels.append(day.strftime('%a'))

        return Response({
            'total_earnings': total_earnings,
            'this_month_earnings': this_month_earnings,
            'active_jobs': active_jobs,
            'pending_orders': pending_orders,
            'completed_jobs': completed_jobs,
            'total_bookings': total_bookings,
            'product_count': product_count,
            'avg_rating': avg_rating,
            'total_reviews': total_reviews,
            'recent_bookings': recent_data,
            'monthly_revenue': monthly_revenue,
            'monthly_labels': monthly_labels,
            'weekly_orders': weekly_orders,
            'weekly_labels': weekly_labels,
        }, status=status.HTTP_200_OK)


# ==================== CUSTOMERS VIEW ====================

class CarpenterCustomersView(APIView):
    """List unique customers who have booked with this carpenter."""
    permission_classes = [IsCarpenterPermission]

    def get(self, request):
        from bookings.models import Booking
        from payments.models import Payment

        user = request.user
        bookings = Booking.objects.filter(carpenter=user)

        # Get unique customer IDs
        customer_ids = bookings.values_list('customer', flat=True).distinct()
        customers = User.objects.filter(id__in=customer_ids)

        customer_list = []
        for customer in customers:
            customer_bookings = bookings.filter(customer=customer)
            total_orders = customer_bookings.count()
            total_spent = float(customer_bookings.aggregate(total=Sum('price'))['total'] or 0)
            last_booking = customer_bookings.order_by('-created_at').first()
            last_order_date = str(last_booking.scheduled_date) if last_booking else ''

            # Determine status
            has_recent = customer_bookings.filter(
                status__in=['pending', 'confirmed', 'in_progress']
            ).exists()
            if total_orders <= 1 and has_recent:
                cust_status = 'new'
            elif has_recent:
                cust_status = 'active'
            else:
                cust_status = 'inactive'

            avatar = ''
            if customer.first_name and customer.last_name:
                avatar = customer.first_name[0].upper() + customer.last_name[0].upper()
            elif customer.username:
                avatar = customer.username[:2].upper()

            customer_list.append({
                'id': customer.id,
                'name': customer.get_full_name() or customer.username,
                'email': customer.email,
                'phone': customer.phone or 'N/A',
                'location': customer.address.split(',')[0] if customer.address else 'N/A',
                'orders': total_orders,
                'spent': total_spent,
                'lastOrder': last_order_date,
                'avatar': avatar,
                'status': cust_status,
            })

        # Sort by total spent descending
        customer_list.sort(key=lambda c: c['spent'], reverse=True)

        return Response(customer_list, status=status.HTTP_200_OK)


# ==================== REVENUE ANALYTICS VIEW ====================

class CarpenterRevenueAnalyticsView(APIView):
    """Revenue analytics: monthly revenue, orders, category breakdown."""
    permission_classes = [IsCarpenterPermission]

    def get(self, request):
        from bookings.models import Booking
        from payments.models import Earning

        user = request.user
        now = timezone.now()

        bookings = Booking.objects.filter(carpenter=user)
        earnings_qs = Earning.objects.filter(carpenter=user)

        # Monthly data for the last 8 months
        monthly_revenue = []
        monthly_orders = []
        monthly_labels = []
        for i in range(7, -1, -1):
            month_start = (now.replace(day=1) - timezone.timedelta(days=i * 30)).replace(
                day=1, hour=0, minute=0, second=0, microsecond=0
            )
            if month_start.month == 12:
                month_end = month_start.replace(year=month_start.year + 1, month=1)
            else:
                month_end = month_start.replace(month=month_start.month + 1)

            rev = float(
                earnings_qs.filter(created_at__gte=month_start, created_at__lt=month_end)
                .aggregate(total=Sum('net_amount'))['total'] or 0
            )
            orders = bookings.filter(created_at__gte=month_start, created_at__lt=month_end).count()
            monthly_revenue.append(rev)
            monthly_orders.append(orders)
            monthly_labels.append(month_start.strftime('%b'))

        # Totals
        total_revenue = sum(monthly_revenue)
        total_orders = sum(monthly_orders)
        avg_revenue = total_revenue / len(monthly_revenue) if monthly_revenue else 0

        # Growth percentage (last month vs previous)
        if len(monthly_revenue) >= 2 and monthly_revenue[-2] > 0:
            growth = ((monthly_revenue[-1] - monthly_revenue[-2]) / monthly_revenue[-2]) * 100
        else:
            growth = 0

        # Category breakdown from products
        products = Product.objects.filter(carpenter=user)
        category_counts = {}
        for p in products:
            cat = p.get_category_display()
            category_counts[cat] = category_counts.get(cat, 0) + p.sales_count
        # If no sales, count by product listing
        if not any(category_counts.values()):
            category_counts = {}
            for p in products:
                cat = p.get_category_display()
                category_counts[cat] = category_counts.get(cat, 0) + 1

        category_labels = list(category_counts.keys()) or ['No Products']
        category_values = list(category_counts.values()) or [0]

        # Top products
        top_products = products.order_by('-sales_count')[:5]
        top_products_data = []
        for rank, p in enumerate(top_products, 1):
            top_products_data.append({
                'rank': rank,
                'product': p.name,
                'sold': p.sales_count,
                'revenue': float(p.price * p.sales_count),
            })

        return Response({
            'monthly_revenue': monthly_revenue,
            'monthly_orders': monthly_orders,
            'monthly_labels': monthly_labels,
            'total_revenue': total_revenue,
            'total_orders': total_orders,
            'avg_revenue': avg_revenue,
            'this_month_revenue': monthly_revenue[-1] if monthly_revenue else 0,
            'growth': round(growth, 1),
            'category_values': category_values,
            'top_products': top_products_data,
        }, status=status.HTTP_200_OK)


class ExpenseListCreateView(generics.ListCreateAPIView):
    permission_classes = [permissions.IsAuthenticated, IsCarpenterPermission]

    def get_serializer_class(self):
        from .serializers import ExpenseSerializer
        return ExpenseSerializer

    def get_queryset(self):
        from .models import Expense
        return Expense.objects.filter(carpenter=self.request.user)

    def perform_create(self, serializer):
        serializer.save(carpenter=self.request.user)


class MaterialUsageLogListCreateView(generics.ListCreateAPIView):
    permission_classes = [permissions.IsAuthenticated, IsCarpenterPermission]

    def get_serializer_class(self):
        from .serializers import MaterialUsageLogSerializer
        return MaterialUsageLogSerializer

    def get_queryset(self):
        from .models import MaterialUsageLog
        return MaterialUsageLog.objects.filter(inventory_item__carpenter=self.request.user)

    def perform_create(self, serializer):
        log = serializer.save()
        item = log.inventory_item
        item.quantity = max(0, item.quantity - log.quantity)
        item.save()

