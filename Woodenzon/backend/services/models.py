from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()


class ServiceCategory(models.Model):
    """
    Categories for carpentry services.
    """
    name = models.CharField(max_length=100)
    description = models.TextField()
    icon = models.CharField(max_length=50, blank=True)
    image = models.ImageField(upload_to='category_images/', blank=True, null=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name_plural = "Service Categories"

    def __str__(self):
        return self.name


class Service(models.Model):
    """
    Carpentry services offered on the platform.
    """
    category = models.ForeignKey(ServiceCategory, on_delete=models.CASCADE, related_name='services')
    name = models.CharField(max_length=200)
    description = models.TextField()
    base_price = models.DecimalField(max_digits=10, decimal_places=2)
    image = models.ImageField(upload_to='service_images/', blank=True, null=True)
    duration_estimate = models.CharField(max_length=50, blank=True)
    is_available = models.BooleanField(default=True)
    is_featured = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name


class ServiceRequest(models.Model):
    """
    Customer service requests.
    """
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('quoted', 'Quoted'),
        ('accepted', 'Accepted'),
        ('in_progress', 'In Progress'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
    ]
    
    customer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='service_requests')
    service = models.ForeignKey(Service, on_delete=models.SET_NULL, null=True, related_name='requests')
    title = models.CharField(max_length=200)
    description = models.TextField()
    address = models.TextField()
    preferred_date = models.DateField(null=True, blank=True)
    budget_min = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    budget_max = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    images = models.JSONField(default=list, blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.title} - {self.customer.username}"


class FurnitureCatalog(models.Model):
    """
    Pre-designed furniture catalog.
    """
    name = models.CharField(max_length=200)
    description = models.TextField()
    category = models.ForeignKey(ServiceCategory, on_delete=models.SET_NULL, null=True)
    image = models.ImageField(upload_to='furniture_catalog/')
    image_url = models.URLField(max_length=500, blank=True, null=True)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    dimensions = models.CharField(max_length=100, blank=True)
    material = models.CharField(max_length=100, blank=True)
    customization_available = models.BooleanField(default=True)
    is_featured = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


class Quotation(models.Model):
    service_request = models.ForeignKey(ServiceRequest, on_delete=models.CASCADE, related_name='quotations')
    carpenter = models.ForeignKey(User, on_delete=models.CASCADE, related_name='received_quotations')
    price = models.DecimalField(max_digits=10, decimal_places=2)
    duration = models.CharField(max_length=50)
    warranty = models.CharField(max_length=50)
    status = models.CharField(max_length=20, choices=[
        ('pending', 'Pending'), ('accepted', 'Accepted'), 
        ('rejected', 'Rejected'), ('countered', 'Countered')
    ], default='pending')
    counter_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)

    def __str__(self):
        return f"Quote from {self.carpenter.username} for Request #{self.service_request.id}"


class InspirationPost(models.Model):
    customer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='inspiration_posts')
    title = models.CharField(max_length=200)
    category = models.CharField(max_length=50, default='Living Room')
    wood = models.CharField(max_length=50, default='White Oak')
    emoji = models.CharField(max_length=10, default='🪵')
    image_url = models.URLField(max_length=500, blank=True, null=True)
    liked_by = models.ManyToManyField(User, related_name='liked_inspirations', blank=True)
    likes = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Inspiration by {self.customer.username} - {self.title}"


class DamageDetectionLog(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    damage_level = models.CharField(max_length=50)
    estimated_cost = models.CharField(max_length=50)
    suggested_action = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Damage Scan for {self.user.username} - {self.damage_level}"


