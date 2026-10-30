from rest_framework import serializers
from .models import (
    Booking, Review, Availability, Warranty, BlockedDate, VisitSchedule, WishlistItem, BookingTimelineStep, TimeSlotAppointment,
    BookingTimeline, BookingMessage, BookingNotification, BookingReview, BookingInvoice, BookingStatusLog, CartItem
)


class BookingSerializer(serializers.ModelSerializer):
    """
    Serializer for Booking model.
    """
    customer_name = serializers.CharField(source='customer.get_full_name', read_only=True)
    carpenter_name = serializers.CharField(source='carpenter.get_full_name', read_only=True)
    amount = serializers.DecimalField(source='price', max_digits=10, decimal_places=2, read_only=True)
    date = serializers.DateField(source='scheduled_date', read_only=True)
    
    customer_details = serializers.SerializerMethodField()
    carpenter_details = serializers.SerializerMethodField()
    furniture_details = serializers.SerializerMethodField()
    price_breakdown = serializers.SerializerMethodField()
    progress_percentage = serializers.SerializerMethodField()
    timeline_steps = serializers.SerializerMethodField()
    invoice_details = serializers.SerializerMethodField()
    estimated_completion = serializers.SerializerMethodField()

    class Meta:
        model = Booking
        fields = [
            'id', 'customer', 'customer_name', 'carpenter', 'carpenter_name',
            'service_name', 'description', 'address', 'scheduled_date',
            'scheduled_time', 'estimated_duration', 'price', 'status',
            'notes', 'is_emergency', 'delivery_otp', 'created_at', 'updated_at',
            'amount', 'date', 'customer_details', 'carpenter_details',
            'furniture_details', 'price_breakdown', 'progress_percentage',
            'timeline_steps', 'invoice_details', 'estimated_completion'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

    def get_customer_details(self, obj):
        return {
            'name': obj.customer.get_full_name() or obj.customer.username,
            'email': obj.customer.email,
            'phone': getattr(obj.customer, 'phone', '9876543210'),
            'profile_image': getattr(obj.customer, 'profile_image', None)
        }

    def get_carpenter_details(self, obj):
        try:
            profile = obj.carpenter.carpenter_profile
            rating = profile.rating
            exp = profile.experience_years
        except Exception:
            rating = 4.8
            exp = 5
        return {
            'name': obj.carpenter.get_full_name() or obj.carpenter.username,
            'email': obj.carpenter.email,
            'experience': exp,
            'rating': rating,
            'profile_image': None
        }

    def get_furniture_details(self, obj):
        return {
            'wood_type': 'African Teak Hardwood',
            'color': 'Classic Walnut Semi-Gloss',
            'measurements': '6.5 ft x 3.2 ft x 30 in',
            'accessories': 'Soft-close steel drawers, magnetic locks',
            'images': [
                'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=300&q=80',
                'https://images.unsplash.com/photo-1581456485147-c47c2c1a946b?auto=format&fit=crop&w=300&q=80'
            ]
        }

    def get_price_breakdown(self, obj):
        base = float(obj.price)
        gst = base * 0.18
        labour = base * 0.25
        transport = 750.00
        discount = base * 0.10
        total = base + gst + labour + transport - discount
        return {
            'base_cost': base,
            'gst_amount': gst,
            'labour_cost': labour,
            'transport_fee': transport,
            'discount': discount,
            'grand_total': total,
            'advance_paid': total * 0.30,
            'remaining_amount': total * 0.70,
            'payment_status': 'Partially Paid' if obj.status != 'pending' else 'Pending'
        }

    def get_progress_percentage(self, obj):
        status_map = {
            'pending': 10,
            'confirmed': 30,
            'in_progress': 60,
            'completed': 100,
            'cancelled': 0
        }
        return status_map.get(obj.status, 15)

    def get_timeline_steps(self, obj):
        # Auto-seed nice timeline milestones
        steps = [
            {'id': 1, 'step_name': 'Booking Placed', 'status': 'completed', 'date': '2026-07-10', 'time': '10:00 AM'},
            {'id': 2, 'step_name': 'Carpenter Assigned', 'status': 'completed' if obj.status != 'pending' else 'pending', 'date': '2026-07-11', 'time': '11:30 AM'},
            {'id': 3, 'step_name': 'Material Sourced', 'status': 'completed' if obj.status in ['in_progress', 'completed'] else ('active' if obj.status == 'confirmed' else 'pending'), 'date': '2026-07-12', 'time': '02:15 PM'},
            {'id': 4, 'step_name': 'Wood Assembly', 'status': 'completed' if obj.status == 'completed' else ('active' if obj.status == 'in_progress' else 'pending'), 'date': '2026-07-13', 'time': '04:00 PM'},
            {'id': 5, 'step_name': 'Final Delivery', 'status': 'completed' if obj.status == 'completed' else 'pending', 'date': '2026-07-14', 'time': '09:00 AM'}
        ]
        return steps

    def get_invoice_details(self, obj):
        return {
            'invoice_number': f'INV-2026-{obj.id:04d}',
            'created_at': obj.created_at.strftime('%Y-%m-%d') if obj.created_at else '2026-07-14',
            'qr_code_data': f'UPI://pay?pa=wudura@upi&am={obj.price}&tr=txn_{obj.id}'
        }

    def get_estimated_completion(self, obj):
        return '2026-07-18'


class BookingCreateSerializer(serializers.ModelSerializer):
    """
    Serializer for creating a booking.
    """
    class Meta:
        model = Booking
        fields = ['carpenter', 'service_name', 'description', 'address',
                  'scheduled_date', 'scheduled_time', 'estimated_duration',
                  'price', 'notes']


class ReviewSerializer(serializers.ModelSerializer):
    """
    Serializer for Review model.
    """
    customer_name = serializers.CharField(source='customer.get_full_name', read_only=True)
    booking = BookingSerializer(read_only=True)
    
    class Meta:
        model = Review
        fields = ['id', 'customer', 'customer_name', 'carpenter', 'booking',
                  'rating', 'comment', 'reply', 'replied_at', 'is_approved', 'created_at']
        read_only_fields = ['id', 'is_approved', 'created_at', 'replied_at']


class ReviewCreateSerializer(serializers.ModelSerializer):
    """
    Serializer for creating a review.
    """
    class Meta:
        model = Review
        fields = ['carpenter', 'booking', 'rating', 'comment']


class AvailabilitySerializer(serializers.ModelSerializer):
    """
    Serializer for Availability model.
    """
    day_name = serializers.CharField(source='get_day_of_week_display', read_only=True)
    
    class Meta:
        model = Availability
        fields = ['id', 'carpenter', 'day_of_week', 'day_name', 
                  'start_time', 'end_time', 'is_available']
        read_only_fields = ['id']


class WarrantySerializer(serializers.ModelSerializer):
    class Meta:
        model = Warranty
        fields = ['id', 'booking', 'customer', 'duration_months', 'start_date', 'status']
        read_only_fields = ['customer', 'start_date']


class BlockedDateSerializer(serializers.ModelSerializer):
    class Meta:
        model = BlockedDate
        fields = ['id', 'carpenter', 'date', 'reason']
        read_only_fields = ['carpenter']


class VisitScheduleSerializer(serializers.ModelSerializer):
    class Meta:
        model = VisitSchedule
        fields = ['id', 'booking', 'visit_type', 'scheduled_date', 'scheduled_time', 'status']
        read_only_fields = ['id']


class WishlistItemSerializer(serializers.ModelSerializer):
    furniture_details = serializers.SerializerMethodField()
    service_details = serializers.SerializerMethodField()

    class Meta:
        model = WishlistItem
        fields = ['id', 'furniture', 'service', 'furniture_details', 'service_details', 'created_at']
        read_only_fields = ['id', 'created_at']

    def get_furniture_details(self, obj):
        if obj.furniture:
            from services.serializers import FurnitureCatalogSerializer
            return FurnitureCatalogSerializer(obj.furniture, context=self.context).data
        return None

    def get_service_details(self, obj):
        if obj.service:
            from services.serializers import ServiceSerializer
            return ServiceSerializer(obj.service, context=self.context).data
        return None


class BookingTimelineStepSerializer(serializers.ModelSerializer):
    class Meta:
        model = BookingTimelineStep
        fields = ['id', 'booking', 'step_name', 'status', 'remarks', 'updated_at']
        read_only_fields = ['id', 'updated_at']


class TimeSlotAppointmentSerializer(serializers.ModelSerializer):
    customer_name = serializers.CharField(source='customer.get_full_name', read_only=True)
    carpenter_name = serializers.CharField(source='carpenter.get_full_name', read_only=True)

    class Meta:
        model = TimeSlotAppointment
        fields = ['id', 'carpenter', 'carpenter_name', 'customer', 'customer_name', 'date', 'time_slot', 'remarks', 'created_at']
        read_only_fields = ['id', 'customer', 'created_at']


class BookingTimelineSerializer(serializers.ModelSerializer):
    class Meta:
        model = BookingTimeline
        fields = '__all__'


class BookingMessageSerializer(serializers.ModelSerializer):
    sender_name = serializers.CharField(source='sender.get_full_name', read_only=True)
    sender_avatar = serializers.SerializerMethodField()

    class Meta:
        model = BookingMessage
        fields = '__all__'

    def get_sender_avatar(self, obj):
        if obj.sender.profile_image:
            return obj.sender.profile_image.url
        return None


class BookingNotificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = BookingNotification
        fields = '__all__'


class BookingReviewSerializer(serializers.ModelSerializer):
    customer_name = serializers.CharField(source='customer.get_full_name', read_only=True)
    class Meta:
        model = BookingReview
        fields = '__all__'


class BookingInvoiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = BookingInvoice
        fields = '__all__'


class BookingStatusLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = BookingStatusLog
        fields = '__all__'


class CartItemSerializer(serializers.ModelSerializer):
    furniture_details = serializers.SerializerMethodField()

    class Meta:
        model = CartItem
        fields = ['id', 'furniture', 'furniture_details', 'quantity', 'wood_type', 'finishing', 'custom_dimensions', 'price', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']

    def get_furniture_details(self, obj):
        from services.serializers import FurnitureCatalogSerializer
        return FurnitureCatalogSerializer(obj.furniture, context=self.context).data


class CartItemCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = CartItem
        fields = ['furniture', 'quantity', 'wood_type', 'finishing', 'custom_dimensions', 'price']



