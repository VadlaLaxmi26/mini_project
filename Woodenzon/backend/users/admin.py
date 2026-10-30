from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User, CarpenterProfile, Subscription, OTP



@admin.register(User)
class CustomUserAdmin(UserAdmin):
    """
    Custom User Admin configuration.
    """
    list_display = ['username', 'email', 'role', 'is_verified', 'is_staff', 'created_at']
    list_filter = ['role', 'is_verified', 'is_staff', 'created_at']
    search_fields = ['username', 'email', 'first_name', 'last_name']
    ordering = ['-created_at']
    
    fieldsets = UserAdmin.fieldsets + (
        ('Additional Info', {'fields': ('role', 'phone', 'address', 'profile_image', 'is_verified')}),
    )


@admin.register(CarpenterProfile)
class CarpenterProfileAdmin(admin.ModelAdmin):
    """
    Carpenter Profile Admin configuration.
    """
    list_display = ['user', 'experience_years', 'hourly_rate', 'is_available', 
                   'rating', 'is_subscribed', 'subscription_plan']
    list_filter = ['is_available', 'is_subscribed', 'subscription_plan', 'experience_years']
    search_fields = ['user__username', 'user__email', 'service_area']
    raw_id_fields = ['user']


@admin.register(Subscription)
class SubscriptionAdmin(admin.ModelAdmin):
    """
    Subscription Admin configuration.
    """
    list_display = ['name', 'plan_type', 'price', 'duration_days', 'is_active']
    list_filter = ['plan_type', 'is_active']
    search_fields = ['name', 'plan_type']


@admin.register(OTP)
class OTPAdmin(admin.ModelAdmin):
    """
    OTP Admin configuration.
    """
    list_display = ['email', 'purpose', 'is_verified', 'created_at', 'expires_at']
    list_filter = ['purpose', 'is_verified', 'created_at']
    search_fields = ['email']
    readonly_fields = ['email', 'otp_code', 'purpose', 'created_at', 'expires_at']


from .models import AddressBook, SavedCard, LoyaltyProfile, FurnitureInventory, DesignBoard, Helper
admin.site.register(AddressBook)
admin.site.register(SavedCard)
admin.site.register(LoyaltyProfile)
admin.site.register(FurnitureInventory)
admin.site.register(DesignBoard)
admin.site.register(Helper)


