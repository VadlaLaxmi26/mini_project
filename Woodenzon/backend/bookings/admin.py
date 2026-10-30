from django.contrib import admin
from .models import Booking, Review, Availability


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ['id', 'customer', 'carpenter', 'service_name', 'scheduled_date', 'status', 'price']
    list_filter = ['status', 'scheduled_date']
    search_fields = ['customer__username', 'carpenter__username', 'service_name']
    raw_id_fields = ['customer', 'carpenter']


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ['customer', 'carpenter', 'rating', 'is_approved', 'created_at']
    list_filter = ['is_approved', 'rating', 'created_at']
    search_fields = ['customer__username', 'carpenter__username', 'comment']
    raw_id_fields = ['customer', 'carpenter', 'booking']


@admin.register(Availability)
class AvailabilityAdmin(admin.ModelAdmin):
    list_display = ['carpenter', 'day_of_week', 'start_time', 'end_time', 'is_available']
    list_filter = ['is_available', 'day_of_week']
    search_fields = ['carpenter__username']
    raw_id_fields = ['carpenter']


from .models import Warranty, BlockedDate, VisitSchedule
admin.site.register(Warranty)
admin.site.register(BlockedDate)
admin.site.register(VisitSchedule)



