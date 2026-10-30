from rest_framework import serializers
from .models import Payment, Advertisement, Earning


class PaymentSerializer(serializers.ModelSerializer):
    """
    Serializer for Payment model.
    """
    customer_name = serializers.CharField(source='customer.get_full_name', read_only=True)
    carpenter_name = serializers.CharField(source='carpenter.get_full_name', read_only=True)
    
    class Meta:
        model = Payment
        fields = ['id', 'booking', 'customer', 'customer_name', 'carpenter', 'carpenter_name',
                  'amount', 'platform_commission', 'net_amount', 'razorpay_order_id',
                  'razorpay_payment_id', 'razorpay_signature', 'status', 'payment_method',
                  'notes', 'created_at', 'updated_at']
        read_only_fields = ['id', 'platform_commission', 'net_amount', 'status', 
                           'razorpay_order_id', 'razorpay_payment_id', 'razorpay_signature',
                           'created_at', 'updated_at']


class PaymentCreateSerializer(serializers.ModelSerializer):
    """
    Serializer for creating a payment.
    """
    class Meta:
        model = Payment
        fields = ['booking', 'amount']


class AdvertisementSerializer(serializers.ModelSerializer):
    """
    Serializer for Advertisement model.
    """
    carpenter_name = serializers.CharField(source='carpenter.get_full_name', read_only=True)
    
    class Meta:
        model = Advertisement
        fields = ['id', 'carpenter', 'carpenter_name', 'title', 'description', 'image',
                  'position', 'start_date', 'end_date', 'amount', 'is_paid', 'status',
                  'clicks', 'views', 'created_at']
        read_only_fields = ['id', 'is_paid', 'status', 'clicks', 'views', 'created_at']


class EarningSerializer(serializers.ModelSerializer):
    """
    Serializer for Earning model.
    """
    carpenter_name = serializers.CharField(source='carpenter.get_full_name', read_only=True)
    
    class Meta:
        model = Earning
        fields = ['id', 'carpenter', 'carpenter_name', 'booking', 'gross_amount',
                  'commission_rate', 'commission_amount', 'net_amount', 'payment_status',
                  'created_at']
        read_only_fields = ['id', 'created_at']

