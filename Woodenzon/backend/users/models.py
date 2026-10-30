from django.db import models
from django.contrib.auth.models import AbstractUser
from django.utils.translation import gettext_lazy as _


class UserRole(models.TextChoices):
    CUSTOMER = 'customer', _('Customer')
    CARPENTER = 'carpenter', _('Carpenter')
    ADMIN = 'admin', _('Admin')


class User(AbstractUser):
    """
    Custom User model with role-based access control.
    """
    role = models.CharField(
        max_length=20,
        choices=UserRole.choices,
        default=UserRole.CUSTOMER
    )
    phone = models.CharField(max_length=20, blank=True)
    address = models.TextField(blank=True)
    profile_image = models.ImageField(upload_to='profile_images/', blank=True, null=True)
    is_verified = models.BooleanField(default=False)
    loyalty_points = models.IntegerField(default=0)
    referral_code = models.CharField(max_length=20, blank=True, null=True)
    referred_by = models.ForeignKey('self', on_delete=models.SET_NULL, null=True, blank=True, related_name='referrals')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.username


class CarpenterProfile(models.Model):
    """
    Profile model for carpenters with additional details and verification workflow.
    """
    STATUS_CHOICES = [
        ('pending', 'Pending Approval'),
        ('under_review', 'Under Review'),
        ('approved', 'Approved (Master Craftsman)'),
        ('rejected', 'Rejected'),
    ]

    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='carpenter_profile')
    shop_name = models.CharField(max_length=200, blank=True, default='')
    craft_specialty = models.CharField(max_length=255, blank=True, default='Solid Teak & Rosewood Furniture')
    bio = models.TextField(blank=True)
    skills = models.TextField(blank=True, help_text="Comma-separated list of skills")
    experience_years = models.IntegerField(default=0)
    hourly_rate = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    service_area = models.CharField(max_length=255, blank=True)
    
    # Workshop Location & Address Details
    shop_address = models.TextField(blank=True, default='')
    city = models.CharField(max_length=100, blank=True, default='')
    state = models.CharField(max_length=100, blank=True, default='')
    pincode = models.CharField(max_length=20, blank=True, default='')
    google_map_location = models.CharField(max_length=500, blank=True, default='', help_text="Google Maps URL or Pinpoint Location")

    # Document Uploads for Proof
    shop_photo = models.FileField(upload_to='verification/shop_photos/', blank=True, null=True)
    aadhar_card = models.FileField(upload_to='verification/aadhar/', blank=True, null=True)
    pan_card = models.FileField(upload_to='verification/pan/', blank=True, null=True)
    experience_certificate = models.FileField(upload_to='verification/exp_certs/', blank=True, null=True)
    other_document = models.FileField(upload_to='verification/others/', blank=True, null=True)

    # Verification Lifecycle & Admin Controls
    verification_status = models.CharField(max_length=30, choices=STATUS_CHOICES, default='pending')
    rejection_reason = models.TextField(blank=True, default='')
    admin_approval_token = models.CharField(max_length=64, blank=True, default='')
    submitted_at = models.DateTimeField(null=True, blank=True)
    reviewed_at = models.DateTimeField(null=True, blank=True)

    is_available = models.BooleanField(default=True)
    portfolio_images = models.JSONField(default=list, blank=True)
    rating = models.DecimalField(max_digits=3, decimal_places=2, default=0)
    total_reviews = models.IntegerField(default=0)
    is_subscribed = models.BooleanField(default=False)
    subscription_plan = models.CharField(max_length=50, blank=True)
    subscription_expiry = models.DateField(null=True, blank=True)
    total_earnings = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    vacation_mode = models.BooleanField(default=False)
    working_hours = models.CharField(max_length=100, default='09:00 AM - 06:00 PM')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Carpenter: {self.user.username} ({self.shop_name or 'Independent'})"


class Subscription(models.Model):
    """
    Subscription plans for carpenters.
    """
    PLAN_CHOICES = [
        ('basic', 'Basic'),
        ('standard', 'Standard'),
        ('premium', 'Premium'),
    ]
    
    name = models.CharField(max_length=50)
    plan_type = models.CharField(max_length=20, choices=PLAN_CHOICES)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    duration_days = models.IntegerField(default=30)
    features = models.JSONField(default=list)
    commission_rate = models.DecimalField(max_digits=5, decimal_places=2, default=10.00)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.plan_type}"


class OTP(models.Model):
    """
    OTP model for email verification.
    """
    email = models.EmailField()
    otp_code = models.CharField(max_length=6)
    purpose = models.CharField(max_length=20, choices=[
        ('registration', 'Registration'),
        ('password_reset', 'Password Reset'),
        ('email_verification', 'Email Verification'),
    ], default='registration')
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField()
    is_verified = models.BooleanField(default=False)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"OTP for {self.email} - {self.purpose}"

    def is_expired(self):
        from django.utils import timezone
        return timezone.now() > self.expires_at


class AddressBook(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='addresses')
    label = models.CharField(max_length=50)
    detail = models.TextField()

    def __str__(self):
        return f"{self.label} for {self.user.username}"


class SavedCard(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='cards')
    card_holder = models.CharField(max_length=150)
    card_number_masked = models.CharField(max_length=20)
    expiry_date = models.CharField(max_length=7)

    def __str__(self):
        return f"Card Ending {self.card_number_masked[-4:]} for {self.user.username}"


class LoyaltyProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='loyalty_profile')
    points = models.IntegerField(default=1250)
    tier = models.CharField(max_length=20, default='Gold')
    referral_code = models.CharField(max_length=20, default='REF-WOOD-92A')
    scratched = models.BooleanField(default=False)

    def __str__(self):
        return f"Loyalty of {self.user.username}"


class FurnitureInventory(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='furniture_inventory')
    name = models.CharField(max_length=200)
    purchase_date = models.DateField()
    warranty = models.CharField(max_length=100)
    value = models.DecimalField(max_digits=10, decimal_places=2)
    maintenance = models.CharField(max_length=100, default='Healthy')

    def __str__(self):
        return f"{self.name} belonging to {self.user.username}"


class DesignBoard(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='design_boards')
    name = models.CharField(max_length=100)
    items = models.JSONField(default=list, blank=True)

    def __str__(self):
        return f"{self.name} of {self.user.username}"


class Helper(models.Model):
    carpenter = models.ForeignKey(User, on_delete=models.CASCADE, related_name='helpers')
    name = models.CharField(max_length=150)
    role = models.CharField(max_length=100)
    phone = models.CharField(max_length=20)
    salary = models.CharField(max_length=50)

    def __str__(self):
        return f"{self.name} helper for {self.carpenter.username}"


class ArtisanConsultation(models.Model):
    """
    Model for bespoke artisan consultations submitted by customers.
    """
    STATUS_CHOICES = [
        ('Pending', 'Pending'),
        ('In Review', 'In Review'),
        ('Contacted', 'Contacted'),
        ('Blueprint Shared', 'Blueprint Shared'),
        ('Completed', 'Completed'),
        ('Cancelled', 'Cancelled')
    ]

    name = models.CharField(max_length=150)
    email = models.EmailField(blank=True, null=True)
    phone = models.CharField(max_length=30)
    room_type = models.CharField(max_length=150, default='Living Room Sofa / Console')
    wood_preference = models.CharField(max_length=150, default='Burma Golden Teak')
    dimensions_notes = models.TextField(blank=True)
    carpenter_name = models.CharField(max_length=150, blank=True, default='Master David Sharma')
    status = models.CharField(max_length=30, choices=STATUS_CHOICES, default='Pending')
    admin_notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"Consultation #{self.id} - {self.name} ({self.room_type})"



