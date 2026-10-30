from django.contrib import admin
from .models import Payment, Advertisement, Earning


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = ['id', 'booking', 'customer', 'carpenter', 'amount', 'status', 'payment_method', 'created_at']
    list_filter = ['status', 'payment_method', 'created_at']
    search_fields = ['customer__username', 'carpenter__username', 'razorpay_order_id']
    raw_id_fields = ['customer', 'carpenter', 'booking']


@admin.register(Advertisement)
class AdvertisementAdmin(admin.ModelAdmin):
    list_display = ['title', 'carpenter', 'position', 'start_date', 'end_date', 'amount', 'is_paid', 'status']
    list_filter = ['status', 'position', 'is_paid']
    search_fields = ['title', 'carpenter__username']
    raw_id_fields = ['carpenter']


@admin.register(Earning)
class EarningAdmin(admin.ModelAdmin):
    list_display = ['carpenter', 'booking', 'gross_amount', 'commission_amount', 'net_amount', 'payment_status', 'created_at']
    list_filter = ['payment_status', 'created_at']
    search_fields = ['carpenter__username']
    raw_id_fields = ['carpenter', 'booking']

