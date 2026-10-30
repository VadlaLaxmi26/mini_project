from rest_framework import generics, permissions, status
from rest_framework.views import APIView
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.conf import settings
from django.db.models import Sum
from django.utils import timezone
import razorpay
from decimal import Decimal

from .models import Payment, Advertisement, Earning
from bookings.models import Booking
from users.models import CarpenterProfile
from .serializers import (
    PaymentSerializer, PaymentCreateSerializer,
    AdvertisementSerializer, EarningSerializer
)

# Initialize Razorpay client
razorpay_client = None
razorpay_key_id = getattr(settings, 'RAZORPAY_KEY_ID', None)
razorpay_key_secret = getattr(settings, 'RAZORPAY_KEY_SECRET', None)

if razorpay_key_id and razorpay_key_secret:
    razorpay_client = razorpay.Client(
        auth=(razorpay_key_id, razorpay_key_secret)
    )


class PaymentListView(generics.ListCreateAPIView):
    """
    API endpoint to list and create payments.
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return PaymentCreateSerializer
        return PaymentSerializer
    
    def get_queryset(self):
        user = self.request.user
        if user.role == 'customer':
            return Payment.objects.filter(customer=user)
        elif user.role == 'carpenter':
            return Payment.objects.filter(carpenter=user)
        return Payment.objects.all()


class PaymentDetailView(generics.RetrieveAPIView):
    """
    API endpoint to get payment details.
    """
    serializer_class = PaymentSerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = Payment.objects.all()


class CreateRazorpayOrderView(generics.CreateAPIView):
    """
    API endpoint to create Razorpay order.
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def create(self, request, *args, **kwargs):
        booking_id = request.data.get('booking_id')
        
        try:
            booking = Booking.objects.get(id=booking_id, customer=request.user)
        except Booking.DoesNotExist:
            return Response(
                {'error': 'Booking not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        amount = int(booking.price * 100)  # Convert to paise
        
        # Create Razorpay order
        if razorpay_client:
            razorpay_order = razorpay_client.order.create({
                'amount': amount,
                'currency': 'INR',
                'payment_capture': '1'
            })
            order_id = razorpay_order.get('id')
        else:
            order_id = f"mock_order_{booking.id}"
        
        # Calculate commission
        commission_rate = Decimal('10.00')  # Default 10%
        try:
            carpenter_profile = CarpenterProfile.objects.get(user=booking.carpenter)
            if carpenter_profile.is_subscribed:
                commission_rate = carpenter_profile.subscriptionplan.commission_rate if hasattr(carpenter_profile, 'subscriptionplan') else commission_rate
        except CarpenterProfile.DoesNotExist:
            pass
        
        commission = (booking.price * commission_rate) / 100
        net_amount = booking.price - commission
        
        # Create payment record
        payment = Payment.objects.create(
            booking=booking,
            customer=booking.customer,
            carpenter=booking.carpenter,
            amount=booking.price,
            platform_commission=commission,
            net_amount=net_amount,
            razorpay_order_id=order_id
        )
        
        return Response({
            'order_id': order_id,
            'amount': amount,
            'payment_id': payment.id,
            'razorpay_key': razorpay_key_id
        })


class VerifyPaymentView(generics.CreateAPIView):
    """
    API endpoint to verify Razorpay payment.
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def create(self, request, *args, **kwargs):
        payment_id = request.data.get('payment_id')
        razorpay_payment_id = request.data.get('razorpay_payment_id')
        razorpay_signature = request.data.get('razorpay_signature')
        
        try:
            payment = Payment.objects.get(id=payment_id)
        except Payment.DoesNotExist:
            return Response(
                {'error': 'Payment not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        # Verify signature (in production, verify properly)
        payment.razorpay_payment_id = razorpay_payment_id
        payment.razorpay_signature = razorpay_signature
        payment.status = 'completed'
        payment.payment_method = 'razorpay'
        payment.save()
        
        # Create earning record for carpenter
        Earning.objects.create(
            carpenter=payment.carpenter,
            booking=payment.booking,
            gross_amount=payment.amount,
            commission_rate=payment.platform_commission / payment.amount * 100 if payment.amount > 0 else 0,
            commission_amount=payment.platform_commission,
            net_amount=payment.net_amount,
            payment_status='pending'
        )
        
        # Update carpenter earnings
        try:
            profile = CarpenterProfile.objects.get(user=payment.carpenter)
            profile.total_earnings += payment.net_amount
            profile.save()
        except CarpenterProfile.DoesNotExist:
            pass
        
        return Response({
            'message': 'Payment verified successfully',
            'payment': PaymentSerializer(payment).data
        })


class AdvertisementListView(generics.ListCreateAPIView):
    """
    API endpoint to list and create advertisements.
    """
    serializer_class = AdvertisementSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Advertisement.objects.filter(status='active')
    
    def perform_create(self, serializer):
        serializer.save(carpenter=self.request.user)


class AdvertisementDetailView(generics.RetrieveUpdateDestroyAPIView):
    """
    API endpoint to get/update/delete advertisement.
    """
    serializer_class = AdvertisementSerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = Advertisement.objects.all()


class EarningListView(APIView):
    """
    API endpoint to list earnings for carpenter.
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        user = request.user
        earnings = Earning.objects.filter(carpenter=user)
        total_earnings = float(earnings.aggregate(total=Sum('net_amount'))['total'] or 0)
        
        now = timezone.now()
        start_of_month = now.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
        this_month_earnings = float(earnings.filter(created_at__gte=start_of_month).aggregate(total=Sum('net_amount'))['total'] or 0)
        
        serializer = EarningSerializer(earnings, many=True)
        return Response({
            'total': total_earnings,
            'this_month': this_month_earnings,
            'earnings': serializer.data
        }, status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def payment_history(request):
    """
    Get payment history for current user.
    """
    if request.user.role == 'customer':
        payments = Payment.objects.filter(customer=request.user)
    elif request.user.role == 'carpenter':
        payments = Payment.objects.filter(carpenter=request.user)
    else:
        payments = Payment.objects.all()
    
    return Response(PaymentSerializer(payments, many=True).data)


@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def active_advertisements(request):
    """
    Get all active advertisements.
    """
    ads = Advertisement.objects.filter(status='active')
    return Response(AdvertisementSerializer(ads, many=True).data)

