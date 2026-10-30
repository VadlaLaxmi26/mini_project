from rest_framework import serializers
from django.contrib.auth import get_user_model
from users.models import CarpenterProfile, Subscription, LoyaltyProfile
from services.models import ServiceCategory, Service, ServiceRequest, Quotation
from bookings.models import Booking, Review
from carpenter.models import Product, ProductImage, InventoryItem
from payments.models import Payment, Earning
from .models import (
    AdminStaff, AdminAuditLog, PlatformConfig, WoodSpecies,
    SupportTicket, SupportTicketMessage, ArtisanPayout,
    WarrantyClaim, PromotionCoupon, HomepageBanner
)

User = get_user_model()


class AdminStaffSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)
    email = serializers.CharField(source='user.email', read_only=True)
    first_name = serializers.CharField(source='user.first_name', read_only=True)
    last_name = serializers.CharField(source='user.last_name', read_only=True)

    class Meta:
        model = AdminStaff
        fields = [
            'id', 'user', 'username', 'email', 'first_name', 'last_name',
            'admin_role', 'department', 'phone', 'custom_permissions',
            'is_active_staff', 'force_password_change', 'last_login_ip',
            'last_action_at', 'created_at'
        ]


class AdminAuditLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = AdminAuditLog
        fields = '__all__'


class PlatformConfigSerializer(serializers.ModelSerializer):
    class Meta:
        model = PlatformConfig
        fields = '__all__'


class WoodSpeciesSerializer(serializers.ModelSerializer):
    class Meta:
        model = WoodSpecies
        fields = '__all__'


class SupportTicketMessageSerializer(serializers.ModelSerializer):
    sender_name = serializers.SerializerMethodField()
    sender_role = serializers.CharField(source='sender.role', read_only=True)

    class Meta:
        model = SupportTicketMessage
        fields = ['id', 'ticket', 'sender', 'sender_name', 'sender_role', 'message', 'is_internal_note', 'attachment_url', 'created_at']

    def get_sender_name(self, obj):
        return obj.sender.get_full_name() or obj.sender.username


class SupportTicketSerializer(serializers.ModelSerializer):
    customer_name = serializers.SerializerMethodField()
    customer_email = serializers.CharField(source='customer.email', read_only=True)
    artisan_name = serializers.SerializerMethodField()
    assigned_admin_name = serializers.SerializerMethodField()
    messages_count = serializers.SerializerMethodField()

    class Meta:
        model = SupportTicket
        fields = [
            'id', 'ticket_number', 'customer', 'customer_name', 'customer_email',
            'artisan', 'artisan_name', 'order_reference', 'category', 'priority',
            'status', 'subject', 'description', 'attachments', 'assigned_admin',
            'assigned_admin_name', 'resolution_summary', 'refund_amount',
            'messages_count', 'created_at', 'updated_at'
        ]

    def get_customer_name(self, obj):
        return obj.customer.get_full_name() or obj.customer.username

    def get_artisan_name(self, obj):
        if obj.artisan:
            return obj.artisan.get_full_name() or obj.artisan.username
        return 'N/A'

    def get_assigned_admin_name(self, obj):
        if obj.assigned_admin:
            return obj.assigned_admin.get_full_name() or obj.assigned_admin.username
        return 'Unassigned'

    def get_messages_count(self, obj):
        return obj.messages.count()


class ArtisanPayoutSerializer(serializers.ModelSerializer):
    carpenter_name = serializers.SerializerMethodField()
    carpenter_email = serializers.CharField(source='carpenter.email', read_only=True)
    carpenter_shop = serializers.SerializerMethodField()
    reviewed_by_name = serializers.SerializerMethodField()

    class Meta:
        model = ArtisanPayout
        fields = [
            'id', 'payout_ref', 'carpenter', 'carpenter_name', 'carpenter_email',
            'carpenter_shop', 'amount_requested', 'platform_commission',
            'gst_tds_deducted', 'net_payout_amount', 'payout_method',
            'payout_destination_masked', 'upi_id', 'status', 'utr_transaction_number',
            'admin_notes', 'reviewed_by', 'reviewed_by_name', 'created_at', 'settled_at'
        ]

    def get_carpenter_name(self, obj):
        return obj.carpenter.get_full_name() or obj.carpenter.username

    def get_carpenter_shop(self, obj):
        try:
            return obj.carpenter.carpenter_profile.shop_name
        except Exception:
            return 'Artisan Workshop'

    def get_reviewed_by_name(self, obj):
        if obj.reviewed_by:
            return obj.reviewed_by.get_full_name() or obj.reviewed_by.username
        return None


class WarrantyClaimSerializer(serializers.ModelSerializer):
    customer_name = serializers.SerializerMethodField()
    carpenter_name = serializers.SerializerMethodField()

    class Meta:
        model = WarrantyClaim
        fields = [
            'id', 'claim_id', 'customer', 'customer_name', 'carpenter',
            'carpenter_name', 'product_name', 'order_id', 'wood_species',
            'issue_type', 'description', 'photos', 'status', 'artisan_notes',
            'admin_verdict', 'warranty_valid_until', 'created_at', 'resolved_at'
        ]

    def get_customer_name(self, obj):
        return obj.customer.get_full_name() or obj.customer.username

    def get_carpenter_name(self, obj):
        if obj.carpenter:
            return obj.carpenter.get_full_name() or obj.carpenter.username
        return 'Woodenzon Master Guild'


class PromotionCouponSerializer(serializers.ModelSerializer):
    class Meta:
        model = PromotionCoupon
        fields = '__all__'


class HomepageBannerSerializer(serializers.ModelSerializer):
    class Meta:
        model = HomepageBanner
        fields = '__all__'
