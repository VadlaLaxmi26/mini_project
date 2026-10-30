from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()


class Booking(models.Model):
    """
    Booking model for carpenter appointments.
    """
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('confirmed', 'Confirmed'),
        ('in_progress', 'In Progress'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
    ]
    
    customer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='customer_bookings')
    carpenter = models.ForeignKey(User, on_delete=models.CASCADE, related_name='carpenter_bookings')
    service_name = models.CharField(max_length=200)
    description = models.TextField()
    address = models.TextField()
    scheduled_date = models.DateField()
    scheduled_time = models.TimeField()
    estimated_duration = models.CharField(max_length=50, blank=True)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    notes = models.TextField(blank=True)
    is_emergency = models.BooleanField(default=False)
    delivery_otp = models.CharField(max_length=6, blank=True, null=True)
    tracking_id = models.CharField(max_length=50, blank=True, null=True, unique=True)
    latitude = models.DecimalField(max_digits=9, decimal_places=6, blank=True, null=True)
    longitude = models.DecimalField(max_digits=9, decimal_places=6, blank=True, null=True)
    current_city = models.CharField(max_length=100, blank=True, default='')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def save(self, *args, **kwargs):
        is_new = self.pk is None
        super().save(*args, **kwargs)
        if is_new and not self.tracking_id:
            import random
            digits = "".join(str(random.randint(0, 9)) for _ in range(5))
            self.tracking_id = f"TRK-{digits}-WD"
            Booking.objects.filter(id=self.id).update(tracking_id=self.tracking_id)

    def __str__(self):
        return f"Booking {self.id} - {self.customer.username} - {self.carpenter.username}"


class Review(models.Model):
    """
    Review and rating system for carpenters.
    """
    customer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='reviews_given')
    carpenter = models.ForeignKey(User, on_delete=models.CASCADE, related_name='reviews_received')
    booking = models.ForeignKey(Booking, on_delete=models.SET_NULL, null=True, related_name='reviews')
    rating = models.IntegerField(choices=[(i, i) for i in range(1, 6)])
    comment = models.TextField()
    reply = models.TextField(blank=True, default='')
    replied_at = models.DateTimeField(null=True, blank=True)
    is_approved = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ['customer', 'booking']

    def __str__(self):
        return f"Review by {self.customer.username} for {self.carpenter.username}"


class Availability(models.Model):
    """
    Carpenter availability schedule.
    """
    carpenter = models.ForeignKey(User, on_delete=models.CASCADE, related_name='availability')
    day_of_week = models.IntegerField(choices=[
        (0, 'Monday'), (1, 'Tuesday'), (2, 'Wednesday'), 
        (3, 'Thursday'), (4, 'Friday'), (5, 'Saturday'), (6, 'Sunday')
    ])
    start_time = models.TimeField()
    end_time = models.TimeField()
    is_available = models.BooleanField(default=True)

    class Meta:
        unique_together = ['carpenter', 'day_of_week']

    def __str__(self):
        return f"{self.carpenter.username} - {self.get_day_of_week_display()}"


class Warranty(models.Model):
    booking = models.ForeignKey(Booking, on_delete=models.CASCADE, related_name='warranties')
    customer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='warranties')
    duration_months = models.IntegerField(default=12)
    start_date = models.DateField(auto_now_add=True)
    status = models.CharField(max_length=20, choices=[('active', 'Active'), ('expired', 'Expired'), ('claimed', 'Claimed')], default='active')

    def __str__(self):
        return f"Warranty for Booking #{self.booking.id}"


class BlockedDate(models.Model):
    carpenter = models.ForeignKey(User, on_delete=models.CASCADE, related_name='blocked_dates')
    date = models.DateField()
    reason = models.CharField(max_length=200, blank=True)

    def __str__(self):
        return f"{self.carpenter.username} blocked {self.date}"


class VisitSchedule(models.Model):
    booking = models.ForeignKey(Booking, on_delete=models.CASCADE, related_name='visits')
    visit_type = models.CharField(max_length=50)
    scheduled_date = models.DateField()
    scheduled_time = models.TimeField()
    status = models.CharField(max_length=20, default='scheduled')

    def __str__(self):
        return f"{self.visit_type} for Booking #{self.booking.id}"


class WishlistItem(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='wishlist_items')
    furniture = models.ForeignKey('services.FurnitureCatalog', on_delete=models.CASCADE, null=True, blank=True)
    service = models.ForeignKey('services.Service', on_delete=models.CASCADE, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Wishlist item for {self.user.username}"


class BookingTimelineStep(models.Model):
    booking = models.ForeignKey(Booking, on_delete=models.CASCADE, related_name='timeline_steps')
    step_name = models.CharField(max_length=100)
    status = models.CharField(max_length=20, choices=[
        ('pending', 'Pending'),
        ('active', 'Active'),
        ('completed', 'Completed')
      ], default='pending')
    remarks = models.TextField(blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Timeline {self.step_name} for Booking #{self.booking.id}"


class TimeSlotAppointment(models.Model):
    carpenter = models.ForeignKey(User, on_delete=models.CASCADE, related_name='carpenter_appointments')
    customer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='customer_appointments')
    date = models.DateField()
    time_slot = models.CharField(max_length=50)
    remarks = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Appointment with {self.carpenter.username} on {self.date} at {self.time_slot}"


class BookingTimeline(models.Model):
    booking = models.ForeignKey(Booking, on_delete=models.CASCADE, related_name='booking_timeline_steps')
    step_name = models.CharField(max_length=100)
    status = models.CharField(max_length=50, default='pending')
    remarks = models.TextField(blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'booking_timeline'


class BookingMessage(models.Model):
    booking = models.ForeignKey(Booking, on_delete=models.CASCADE, related_name='booking_chat_messages')
    sender = models.ForeignKey(User, on_delete=models.CASCADE)
    message_text = models.TextField(blank=True)
    image = models.ImageField(upload_to='chat_images/', null=True, blank=True)
    audio = models.FileField(upload_to='chat_audio/', null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    is_seen = models.BooleanField(default=False)

    class Meta:
        db_table = 'booking_messages'


class BookingNotification(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='booking_bell_notifications')
    booking = models.ForeignKey(Booking, on_delete=models.CASCADE, null=True, blank=True)
    title = models.CharField(max_length=200)
    message = models.TextField()
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'booking_notifications'


class BookingReview(models.Model):
    booking = models.ForeignKey(Booking, on_delete=models.CASCADE, related_name='booking_reviews_set')
    customer = models.ForeignKey(User, on_delete=models.CASCADE)
    rating = models.IntegerField(default=5)
    comment = models.TextField()
    media_urls = models.JSONField(default=list, blank=True)
    recommend = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'booking_reviews'


class BookingInvoice(models.Model):
    booking = models.OneToOneField(Booking, on_delete=models.CASCADE, related_name='booking_invoice_record')
    invoice_number = models.CharField(max_length=100, unique=True)
    qr_code_data = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'booking_invoice'


class BookingStatusLog(models.Model):
    booking = models.ForeignKey(Booking, on_delete=models.CASCADE, related_name='booking_status_logs')
    status = models.CharField(max_length=50)
    changed_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'booking_status_logs'


class CartItem(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='cart_items')
    furniture = models.ForeignKey('services.FurnitureCatalog', on_delete=models.CASCADE, related_name='cart_items')
    quantity = models.PositiveIntegerField(default=1)
    wood_type = models.CharField(max_length=100, blank=True, default='')
    finishing = models.CharField(max_length=100, blank=True, default='')
    custom_dimensions = models.CharField(max_length=100, blank=True, default='')
    price = models.DecimalField(max_digits=10, decimal_places=2)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'cart_items'

    def __str__(self):
        return f"Cart item {self.id} for {self.user.username}"



