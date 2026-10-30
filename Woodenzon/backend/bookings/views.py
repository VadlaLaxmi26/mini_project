from rest_framework import generics, permissions, status
from rest_framework.views import APIView
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.db import models
from django.db.models import Avg
from django.shortcuts import get_object_or_404
from django.utils import timezone
from .models import (
    Booking, Review, Availability, WishlistItem, BookingTimelineStep, TimeSlotAppointment,
    BookingTimeline, BookingMessage, BookingNotification, BookingReview, BookingInvoice, BookingStatusLog, CartItem
)
from users.models import CarpenterProfile
from .serializers import (
    BookingSerializer, BookingCreateSerializer,
    ReviewSerializer, ReviewCreateSerializer,
    AvailabilitySerializer,
    WishlistItemSerializer, BookingTimelineStepSerializer, TimeSlotAppointmentSerializer,
    BookingTimelineSerializer, BookingMessageSerializer, BookingNotificationSerializer,
    BookingReviewSerializer, BookingInvoiceSerializer, BookingStatusLogSerializer,
    CartItemSerializer, CartItemCreateSerializer
)


class BookingListView(generics.ListCreateAPIView):
    """
    API endpoint to list and create bookings.
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return BookingCreateSerializer
        return BookingSerializer
    
    def get_queryset(self):
        user = self.request.user
        if user.role == 'customer':
            return Booking.objects.filter(customer=user)
        elif user.role == 'carpenter':
            return Booking.objects.filter(carpenter=user)
        return Booking.objects.all()

    def list(self, request, *args, **kwargs):
        queryset = self.get_queryset()
        
        # Apply Search
        search = request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                models.Q(id__icontains=search) |
                models.Q(service_name__icontains=search) |
                models.Q(carpenter__first_name__icontains=search) |
                models.Q(carpenter__last_name__icontains=search)
            )

        # Apply Date Range
        start_date = request.query_params.get('start_date')
        end_date = request.query_params.get('end_date')
        if start_date and end_date:
            queryset = queryset.filter(scheduled_date__range=[start_date, end_date])

        # Apply Price Range
        min_price = request.query_params.get('min_price')
        max_price = request.query_params.get('max_price')
        if min_price:
            queryset = queryset.filter(price__gte=min_price)
        if max_price:
            queryset = queryset.filter(price__lte=max_price)

        # Apply Status Filter
        status_filter = request.query_params.get('status')
        if status_filter and status_filter != 'all':
            queryset = queryset.filter(status=status_filter)

        # Apply Sorting
        sort_by = request.query_params.get('sort_by')
        if sort_by == 'newest':
            queryset = queryset.order_by('-created_at')
        elif sort_by == 'oldest':
            queryset = queryset.order_by('created_at')
        elif sort_by == 'highest_price':
            queryset = queryset.order_by('-price')
        elif sort_by == 'lowest_price':
            queryset = queryset.order_by('price')
        else:
            queryset = queryset.order_by('-created_at')

        # Pagination
        page = int(request.query_params.get('page', 1))
        page_size = int(request.query_params.get('page_size', 10))
        offset = (page - 1) * page_size
        total_count = queryset.count()
        results = queryset[offset:offset+page_size]

        serializer = self.get_serializer(results, many=True)

        # Compute stats for this user
        user = request.user
        user_bookings = Booking.objects.filter(customer=user) if user.role == 'customer' else Booking.objects.filter(carpenter=user)
        total_spent = float(user_bookings.exclude(status='cancelled').aggregate(total=models.Sum('price'))['total'] or 0)
        
        stats = {
            'total_bookings': user_bookings.count(),
            'active_orders': user_bookings.filter(status__in=['confirmed', 'in_progress']).count(),
            'completed_orders': user_bookings.filter(status='completed').count(),
            'cancelled_orders': user_bookings.filter(status='cancelled').count(),
            'pending_quotations': user_bookings.filter(status='pending').count(),
            'total_amount_spent': total_spent
        }

        # Calculate tab counts
        counts = {
            'all': user_bookings.count(),
            'pending': user_bookings.filter(status='pending').count(),
            'confirmed': user_bookings.filter(status='confirmed').count(),
            'in_progress': user_bookings.filter(status='in_progress').count(),
            'completed': user_bookings.filter(status='completed').count(),
            'cancelled': user_bookings.filter(status='cancelled').count(),
            'quotations': user_bookings.filter(status='pending').count()
        }

        return Response({
            'count': total_count,
            'results': serializer.data,
            'stats': stats,
            'counts': counts
        })
    
    def perform_create(self, serializer):
        serializer.save(customer=self.request.user)


class BookingDetailView(generics.RetrieveUpdateDestroyAPIView):
    """
    API endpoint to get/update/delete a booking.
    """
    serializer_class = BookingSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        user = self.request.user
        if user.role == 'customer':
            return Booking.objects.filter(customer=user)
        elif user.role == 'carpenter':
            return Booking.objects.filter(carpenter=user)
        return Booking.objects.all()


class BookingStatusUpdateView(generics.UpdateAPIView):
    """
    API endpoint to update booking status.
    """
    serializer_class = BookingSerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = Booking.objects.all()
    
    def update(self, request, *args, **kwargs):
        booking = self.get_object()
        new_status = request.data.get('status')
        
        if new_status not in dict(Booking.STATUS_CHOICES):
            return Response(
                {'error': 'Invalid status'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        booking.status = new_status
        booking.save()
        
        return Response(BookingSerializer(booking).data)


class ReviewListView(generics.ListCreateAPIView):
    """
    API endpoint to list and create reviews.
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return ReviewCreateSerializer
        return ReviewSerializer
    
    def get_queryset(self):
        carpenter_id = self.request.query_params.get('carpenter')
        if carpenter_id:
            return Review.objects.filter(carpenter_id=carpenter_id, is_approved=True)
        return Review.objects.filter(is_approved=True)
    
    def perform_create(self, serializer):
        review = serializer.save(customer=self.request.user)
        
        # Update carpenter rating
        carpenter = review.carpenter
        avg_rating = Review.objects.filter(
            carpenter=carpenter, 
            is_approved=True
        ).aggregate(Avg('rating'))['rating__avg']
        
        try:
            profile = CarpenterProfile.objects.get(user=carpenter)
            profile.rating = avg_rating or 0
            profile.total_reviews = Review.objects.filter(carpenter=carpenter, is_approved=True).count()
            profile.save()
        except CarpenterProfile.DoesNotExist:
            pass


class ReviewDetailView(generics.RetrieveDestroyAPIView):
    """
    API endpoint to get/delete a review.
    """
    serializer_class = ReviewSerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = Review.objects.all()


class AvailabilityListView(generics.ListCreateAPIView):
    """
    API endpoint to list and create availability.
    """
    serializer_class = AvailabilitySerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        carpenter_id = self.request.query_params.get('carpenter')
        if carpenter_id:
            return Availability.objects.filter(carpenter_id=carpenter_id)
        return Availability.objects.filter(carpenter=self.request.user)
    
    def perform_create(self, serializer):
        serializer.save(carpenter=self.request.user)


class AvailabilityDetailView(generics.RetrieveUpdateDestroyAPIView):
    """
    API endpoint to get/update/delete availability.
    """
    serializer_class = AvailabilitySerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = Availability.objects.all()


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def carpenter_bookings(request):
    """
    Get all bookings for a carpenter.
    """
    if request.user.role != 'carpenter':
        return Response(
            {'error': 'Only carpenters can access this endpoint'},
            status=status.HTTP_403_FORBIDDEN
        )
    
    bookings = Booking.objects.filter(carpenter=request.user)
    return Response(BookingSerializer(bookings, many=True).data)


@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def carpenter_reviews(request, carpenter_id):
    """
    Get all reviews for a specific carpenter.
    """
    reviews = Review.objects.filter(
        carpenter_id=carpenter_id, 
        is_approved=True
    )
    return Response(ReviewSerializer(reviews, many=True).data)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def reply_to_review(request, review_id):
    """
    Allow a carpenter to reply to a review left for them.
    """
    if request.user.role != 'carpenter':
        return Response(
            {'error': 'Only carpenters can reply to reviews'},
            status=status.HTTP_403_FORBIDDEN
        )
    review = get_object_or_404(Review, pk=review_id, carpenter=request.user)
    reply_text = request.data.get('reply')
    if not reply_text:
        return Response(
            {'error': 'Reply text is required'},
            status=status.HTTP_400_BAD_REQUEST
        )
    review.reply = reply_text
    review.replied_at = timezone.now()
    review.save()
    return Response(ReviewSerializer(review).data, status=status.HTTP_200_OK)


class WarrantyListCreateView(generics.ListCreateAPIView):
    permission_classes = [permissions.IsAuthenticated]

    def get_serializer_class(self):
        from .serializers import WarrantySerializer
        return WarrantySerializer

    def get_queryset(self):
        from .models import Warranty
        return Warranty.objects.filter(customer=self.request.user)

    def perform_create(self, serializer):
        serializer.save(customer=self.request.user)


class WarrantyClaimView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, pk):
        from .models import Warranty
        from .serializers import WarrantySerializer
        from django.shortcuts import get_object_or_404
        warranty = get_object_or_404(Warranty, pk=pk, customer=request.user)
        warranty.status = 'claimed'
        warranty.save()
        return Response({
            'success': True,
            'message': 'Warranty claim registered successfully.',
            'warranty': WarrantySerializer(warranty).data
        }, status=status.HTTP_200_OK)


class BlockedDateListCreateView(generics.ListCreateAPIView):
    permission_classes = [permissions.IsAuthenticated]

    def get_serializer_class(self):
        from .serializers import BlockedDateSerializer
        return BlockedDateSerializer

    def get_queryset(self):
        from .models import BlockedDate
        return BlockedDate.objects.filter(carpenter=self.request.user)

    def perform_create(self, serializer):
        serializer.save(carpenter=self.request.user)


class VisitScheduleListCreateView(generics.ListCreateAPIView):
    permission_classes = [permissions.IsAuthenticated]

    def get_serializer_class(self):
        from .serializers import VisitScheduleSerializer
        return VisitScheduleSerializer

    def get_queryset(self):
        from .models import VisitSchedule
        return VisitSchedule.objects.all()


class WishlistListCreateView(generics.ListCreateAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = WishlistItemSerializer

    def get_queryset(self):
        return WishlistItem.objects.filter(user=self.request.user).select_related('furniture', 'service')

    def create(self, request, *args, **kwargs):
        furniture_id = request.data.get('furniture')
        service_id = request.data.get('service')

        # Check for existing wishlist item to prevent duplicates
        existing = None
        if furniture_id:
            existing = WishlistItem.objects.filter(user=request.user, furniture_id=furniture_id).first()
        elif service_id:
            existing = WishlistItem.objects.filter(user=request.user, service_id=service_id).first()

        if existing:
            serializer = self.get_serializer(existing)
            return Response(serializer.data, status=status.HTTP_200_OK)

        return super().create(request, *args, **kwargs)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class WishlistDeleteView(generics.DestroyAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = WishlistItemSerializer

    def get_queryset(self):
        return WishlistItem.objects.filter(user=self.request.user)


class WishlistToggleView(APIView):
    """Toggle wishlist: add if not present, remove if already saved."""
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        furniture_id = request.data.get('furniture')
        if not furniture_id:
            return Response({"error": "furniture id is required."}, status=status.HTTP_400_BAD_REQUEST)

        existing = WishlistItem.objects.filter(user=request.user, furniture_id=furniture_id).first()
        if existing:
            existing.delete()
            return Response({"saved": False, "message": "Removed from wishlist."}, status=status.HTTP_200_OK)
        else:
            item = WishlistItem.objects.create(user=request.user, furniture_id=furniture_id)
            serializer = WishlistItemSerializer(item, context={'request': request})
            return Response({"saved": True, "message": "Added to wishlist.", "item": serializer.data}, status=status.HTTP_201_CREATED)


class BookingTimelineListView(generics.ListAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = BookingTimelineStepSerializer

    def get_queryset(self):
        booking_id = self.kwargs.get('booking_id')
        queryset = BookingTimelineStep.objects.filter(booking_id=booking_id)
        if not queryset.exists():
            # Auto-seed standard timeline steps for the booking!
            booking = get_object_or_404(Booking, id=booking_id)
            BookingTimelineStep.objects.create(booking=booking, step_name="Order Placed", status="completed", remarks="Booking created and confirmed.")
            BookingTimelineStep.objects.create(booking=booking, step_name="Design Approved", status="completed", remarks="Dimensions and timber grain profile selected.")
            BookingTimelineStep.objects.create(booking=booking, step_name="Construction", status="active", remarks="Woodcutter profiling timber boards.")
            BookingTimelineStep.objects.create(booking=booking, step_name="Polishing & Finish", status="pending", remarks="")
            BookingTimelineStep.objects.create(booking=booking, step_name="Delivery Transit", status="pending", remarks="")
            BookingTimelineStep.objects.create(booking=booking, step_name="Completed", status="pending", remarks="")
            queryset = BookingTimelineStep.objects.filter(booking_id=booking_id)
        return queryset


class BookingTimelineStepUpdateView(generics.UpdateAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = BookingTimelineStepSerializer
    queryset = BookingTimelineStep.objects.all()

    def update(self, request, *args, **kwargs):
        if request.user.role != 'carpenter':
            return Response({'error': 'Only carpenters can update timeline steps'}, status=status.HTTP_403_FORBIDDEN)
        return super().update(request, *args, **kwargs)


class TimeSlotAppointmentListCreateView(generics.ListCreateAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = TimeSlotAppointmentSerializer

    def get_queryset(self):
        user = self.request.user
        if user.role == 'customer':
            return TimeSlotAppointment.objects.filter(customer=user)
        return TimeSlotAppointment.objects.filter(carpenter=user)

    def perform_create(self, serializer):
        serializer.save(customer=self.request.user)


class BookingCancelView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def put(self, request):
        booking_id = request.data.get('booking_id')
        booking = get_object_or_404(Booking, id=booking_id)
        if request.user.role == 'customer' and booking.customer != request.user:
            return Response({'error': 'Unauthorized'}, status=status.HTTP_403_FORBIDDEN)
        if request.user.role == 'carpenter' and booking.carpenter != request.user:
            return Response({'error': 'Unauthorized'}, status=status.HTTP_403_FORBIDDEN)
            
        booking.status = 'cancelled'
        booking.save()
        BookingStatusLog.objects.create(booking=booking, status='cancelled')
        
        # Create a notification
        BookingNotification.objects.create(
            user=booking.customer,
            booking=booking,
            title='Booking Cancelled',
            message=f"Your booking #{booking.id} has been cancelled successfully."
        )
        BookingNotification.objects.create(
            user=booking.carpenter,
            booking=booking,
            title='Booking Cancelled',
            message=f"Booking #{booking.id} has been cancelled by the customer."
        )
        return Response({'success': True, 'message': 'Booking cancelled successfully', 'booking': BookingSerializer(booking).data})


class BookingReviewView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request):
        booking_id = request.data.get('booking_id')
        rating = request.data.get('rating')
        comment = request.data.get('comment')
        recommend = request.data.get('recommend', True)
        media_urls = request.data.get('media_urls', [])
        
        booking = get_object_or_404(Booking, id=booking_id)
        if booking.customer != request.user:
            return Response({'error': 'Unauthorized'}, status=status.HTTP_403_FORBIDDEN)
            
        # Create optional review record
        rev = BookingReview.objects.create(
            booking=booking,
            customer=request.user,
            rating=rating,
            comment=comment,
            media_urls=media_urls,
            recommend=recommend
        )
        
        # Also create notification
        BookingNotification.objects.create(
            user=booking.carpenter,
            booking=booking,
            title='Review Received',
            message=f"You received a {rating}-star review for booking #{booking.id}."
        )
        
        # Update carpenter profile averages
        carpenter = booking.carpenter
        reviews = BookingReview.objects.filter(booking__carpenter=carpenter)
        avg_rating = reviews.aggregate(Avg('rating'))['rating__avg'] or 5
        try:
            profile = carpenter.carpenter_profile
            profile.rating = avg_rating
            profile.total_reviews = reviews.count()
            profile.save()
        except Exception:
            pass
            
        return Response({'success': True, 'message': 'Review submitted successfully', 'review': BookingReviewSerializer(rev).data})


class BookingChatView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request):
        booking_id = request.data.get('booking_id')
        message_text = request.data.get('message_text', '')
        image = request.FILES.get('image')
        audio = request.FILES.get('audio')
        
        booking = get_object_or_404(Booking, id=booking_id)
        if request.user != booking.customer and request.user != booking.carpenter:
            return Response({'error': 'Unauthorized'}, status=status.HTTP_403_FORBIDDEN)
            
        msg = BookingMessage.objects.create(
            booking=booking,
            sender=request.user,
            message_text=message_text,
            image=image,
            audio=audio
        )
        
        # Create notification for other party
        recipient = booking.carpenter if request.user == booking.customer else booking.customer
        BookingNotification.objects.create(
            user=recipient,
            booking=booking,
            title='New Chat Message',
            message=f"New message from {request.user.get_full_name() or request.user.username} for booking #{booking.id}."
        )
        
        return Response({'success': True, 'message': BookingMessageSerializer(msg).data})


class BookingTimelineView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        booking_id = request.query_params.get('booking_id')
        booking = get_object_or_404(Booking, id=booking_id)
        serializer = BookingSerializer(booking)
        return Response(serializer.data['timeline_steps'])


class BookingInvoiceView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        booking_id = request.query_params.get('booking_id')
        booking = get_object_or_404(Booking, id=booking_id)
        serializer = BookingSerializer(booking)
        return Response(serializer.data['invoice_details'])


class BookingNotificationsView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        notes = BookingNotification.objects.filter(user=request.user).order_by('-created_at')
        unread_count = notes.filter(is_read=False).count()
        
        if not notes.exists():
            return Response({
                'unread_count': 0,
                'notifications': [
                    {
                        'id': 1,
                        'title': 'Welcome to Wudura App',
                        'message': 'Explore premium solid hardwood & wrought iron furniture, consult master artisans, and track your custom orders live!',
                        'is_read': True,
                        'created_at': timezone.now().strftime('%Y-%m-%d %H:%M')
                      }
                ]
            })
            
        serializer = BookingNotificationSerializer(notes, many=True)
        return Response({
            'unread_count': unread_count,
            'notifications': serializer.data
        })


class BookingPaymentHistoryView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        user = request.user
        bookings = Booking.objects.filter(customer=user) if user.role == 'customer' else Booking.objects.filter(carpenter=user)
        
        history = []
        for b in bookings:
            breakdown = BookingSerializer(b).data['price_breakdown']
            history.append({
                'booking_id': b.id,
                'service_name': b.service_name,
                'price': float(b.price),
                'advance_paid': breakdown['advance_paid'],
                'remaining_amount': breakdown['remaining_amount'],
                'payment_status': breakdown['payment_status'],
                'date': b.created_at.strftime('%Y-%m-%d')
            })
        return Response(history)


class BookingProgressView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        booking_id = request.query_params.get('booking_id')
        booking = get_object_or_404(Booking, id=booking_id)
        serializer = BookingSerializer(booking)
        return Response({
            'booking_id': booking.id,
            'progress_percentage': serializer.data['progress_percentage'],
            'estimated_completion': serializer.data['estimated_completion'],
            'status': booking.status
        })


class TrackProductView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request, tracking_id):
        from django.shortcuts import get_object_or_404
        from django.utils import timezone
        
        booking = Booking.objects.filter(tracking_id__iexact=tracking_id).first()
        if not booking:
            # Fallback to booking ID if numeric
            if tracking_id.isdigit():
                booking = Booking.objects.filter(id=int(tracking_id)).first()
        
        if not booking:
            return Response(
                {"error": f"No order found with tracking ID '{tracking_id}'"}, 
                status=status.HTTP_404_NOT_FOUND
            )
            
        if booking.customer != request.user and booking.carpenter != request.user and request.user.role != 'admin':
            return Response(
                {"error": "You do not have permission to track this order."},
                status=status.HTTP_403_FORBIDDEN
            )
            
        timeline = []
        for step in booking.timeline_steps.all().order_by('id'):
            timeline.append({
                "step_name": step.step_name,
                "status": step.status,
                "remarks": step.remarks,
                "updated_at": step.updated_at.strftime('%Y-%m-%d %H:%M')
            })
            
        if not timeline:
            timeline = [
                {"step_name": "Order Confirmed", "status": "completed", "remarks": "Wood materials and design layout verified.", "updated_at": booking.created_at.strftime('%Y-%m-%d %H:%M')},
                {"step_name": "In Production", "status": "active", "remarks": "Polishing the solid wood panels.", "updated_at": booking.updated_at.strftime('%Y-%m-%d %H:%M')},
                {"step_name": "In Transit", "status": "pending", "remarks": "Awaiting shipment dispatcher.", "updated_at": ""},
                {"step_name": "Delivered", "status": "pending", "remarks": "Pending customer signature.", "updated_at": ""}
            ]
            
        lat = booking.latitude or 17.4483
        lng = booking.longitude or 78.3741
        
        if not booking.latitude or not booking.longitude:
            if booking.status == 'pending':
                lat, lng = 17.4483, 78.3741
            elif booking.status == 'confirmed':
                lat, lng = 17.4483, 78.3741
            elif booking.status == 'in_progress':
                lat, lng = 17.4485, 78.3845
            elif booking.status == 'completed':
                lat, lng = 17.4435, 78.3780
            else:
                lat, lng = 17.4325, 78.4070
                
        return Response({
            "booking_id": booking.id,
            "tracking_id": booking.tracking_id or f"TRK-{booking.id:05d}-WD",
            "service_name": booking.service_name,
            "status": booking.status,
            "current_city": booking.current_city or "Hyderabad",
            "latitude": float(lat),
            "longitude": float(lng),
            "customer_address": booking.address,
            "estimated_delivery": booking.scheduled_date.strftime('%Y-%m-%d') if booking.scheduled_date else "TBD",
            "timeline": timeline
        })


class CartListCreateView(generics.ListCreateAPIView):
    permission_classes = [permissions.IsAuthenticated]

    def get_serializer_class(self):
        if self.request.method == 'POST':
            return CartItemCreateSerializer
        return CartItemSerializer

    def get_queryset(self):
        return CartItem.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        furniture = serializer.validated_data.get('furniture')
        wood_type = serializer.validated_data.get('wood_type', '')
        finishing = serializer.validated_data.get('finishing', '')
        custom_dimensions = serializer.validated_data.get('custom_dimensions', '')
        quantity = serializer.validated_data.get('quantity', 1)
        
        existing_item = CartItem.objects.filter(
            user=self.request.user,
            furniture=furniture,
            wood_type=wood_type,
            finishing=finishing,
            custom_dimensions=custom_dimensions
        ).first()

        if existing_item:
            existing_item.quantity += quantity
            existing_item.save()
        else:
            serializer.save(user=self.request.user)


class CartDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = CartItemSerializer

    def get_queryset(self):
        return CartItem.objects.filter(user=self.request.user)


class CartCheckoutView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        from django.contrib.auth import get_user_model
        User = get_user_model()
        
        cart_items = CartItem.objects.filter(user=request.user)
        if not cart_items.exists():
            return Response({"error": "Your cart is empty."}, status=status.HTTP_400_BAD_REQUEST)

        # Get default carpenter
        carpenter = User.objects.filter(role='carpenter').first()
        if not carpenter:
            carpenter = User.objects.filter(is_superuser=True).first()

        created_bookings = []
        for item in cart_items:
            booking = Booking.objects.create(
                customer=request.user,
                carpenter=carpenter,
                service_name=f"Customized {item.furniture.name}",
                description=f"Bespoke furniture checkout order. Material: {item.furniture.material}, Custom Wood: {item.wood_type}, Finishing: {item.finishing}, Custom Dimensions: {item.custom_dimensions}, Quantity: {item.quantity}",
                address=request.data.get('address', 'Customer Address'),
                scheduled_date=timezone.now().date() + timezone.timedelta(days=7),
                scheduled_time=timezone.now().time(),
                price=item.price * item.quantity,
                status='confirmed'
            )
            # Create default timeline steps
            BookingTimelineStep.objects.create(
                booking=booking,
                step_name="Order Confirmed",
                status="completed",
                remarks="Bespoke furniture checkout order placed successfully."
            )
            BookingTimelineStep.objects.create(
                booking=booking,
                step_name="In Production",
                status="active",
                remarks=f"Vetting raw materials for {item.wood_type} construction."
            )
            created_bookings.append(booking)

        # Clear cart
        cart_items.delete()

        serializer = BookingSerializer(created_bookings, many=True)
        return Response({
            "message": "Checkout complete! Your custom carpentry orders have been scheduled.",
            "orders": serializer.data
        }, status=status.HTTP_201_CREATED)






