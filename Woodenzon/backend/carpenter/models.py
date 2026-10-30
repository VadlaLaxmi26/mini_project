"""
Models for the Carpenter Dashboard additional features.
This is an extension app for products, inventory, messages, and notifications.
"""
from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()


class Product(models.Model):
    """Product/item listed by a carpenter for sale."""
    CATEGORY_CHOICES = [
        ('furniture', 'Furniture'),
        ('storage', 'Storage'),
        ('decor', 'Decor'),
        ('outdoor', 'Outdoor'),
        ('kitchen', 'Kitchen'),
        ('bedroom', 'Bedroom'),
        ('office', 'Office'),
        ('custom', 'Custom'),
    ]
    STATUS_CHOICES = [
        ('draft', 'Draft'),
        ('active', 'Active'),
        ('out_of_stock', 'Out of Stock'),
        ('low_stock', 'Low Stock'),
        ('archived', 'Archived'),
    ]

    carpenter = models.ForeignKey(User, on_delete=models.CASCADE, related_name='products')
    name = models.CharField(max_length=200)
    description = models.TextField()
    category = models.CharField(max_length=30, choices=CATEGORY_CHOICES)
    material = models.CharField(max_length=100, blank=True)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    stock = models.PositiveIntegerField(default=0)
    min_stock_alert = models.PositiveIntegerField(default=2, help_text='Notify when stock falls below this')
    dimensions = models.CharField(max_length=100, blank=True, help_text='L×W×H in cm')
    weight_kg = models.DecimalField(max_digits=6, decimal_places=2, null=True, blank=True)
    delivery_days = models.PositiveIntegerField(default=7)
    is_customizable = models.BooleanField(default=False)
    tags = models.JSONField(default=list, blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='active')
    views = models.PositiveIntegerField(default=0)
    sales_count = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.name} by {self.carpenter.username}"

    def save(self, *args, **kwargs):
        # Auto-update status based on stock
        if self.stock == 0:
            self.status = 'out_of_stock'
        elif self.stock <= self.min_stock_alert:
            self.status = 'low_stock'
        elif self.status in ('out_of_stock', 'low_stock'):
            self.status = 'active'
        super().save(*args, **kwargs)

    class Meta:
        ordering = ['-created_at']


class ProductImage(models.Model):
    """Images associated with a Product."""
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='products/')
    is_primary = models.BooleanField(default=False)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Image for {self.product.name}"


class ProductHistory(models.Model):
    """Audit log for product changes."""
    ACTION_CHOICES = [
        ('created', 'Created'),
        ('updated', 'Updated'),
        ('sold', 'Sold'),
        ('restocked', 'Restocked'),
        ('archived', 'Archived'),
        ('out_of_stock', 'Out of Stock'),
    ]
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='history')
    action = models.CharField(max_length=20, choices=ACTION_CHOICES)
    details = models.TextField(blank=True)
    old_value = models.JSONField(null=True, blank=True)
    new_value = models.JSONField(null=True, blank=True)
    performed_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']


class InventoryItem(models.Model):
    """Raw material / supply tracking for carpenters."""
    UNIT_CHOICES = [
        ('kg', 'Kilogram'),
        ('g', 'Gram'),
        ('pcs', 'Pieces'),
        ('litre', 'Litre'),
        ('ml', 'Millilitre'),
        ('m', 'Metre'),
        ('ft', 'Feet'),
    ]
    carpenter = models.ForeignKey(User, on_delete=models.CASCADE, related_name='inventory')
    name = models.CharField(max_length=200)
    category = models.CharField(max_length=100, blank=True)
    unit = models.CharField(max_length=10, choices=UNIT_CHOICES)
    quantity = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    min_stock = models.DecimalField(max_digits=10, decimal_places=2, default=10)
    unit_price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    supplier = models.CharField(max_length=200, blank=True)
    notes = models.TextField(blank=True)
    last_restocked = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.name} ({self.quantity} {self.unit})"

    @property
    def total_value(self):
        return float(self.quantity) * float(self.unit_price)

    @property
    def stock_status(self):
        if self.quantity == 0:
            return 'out_of_stock'
        if self.quantity <= self.min_stock:
            return 'low_stock'
        return 'in_stock'

    class Meta:
        ordering = ['name']


class Message(models.Model):
    """In-app messaging between carpenter and customer."""
    sender = models.ForeignKey(User, on_delete=models.CASCADE, related_name='messages_sent')
    receiver = models.ForeignKey(User, on_delete=models.CASCADE, related_name='messages_received')
    content = models.TextField()
    is_read = models.BooleanField(default=False)
    booking = models.ForeignKey(
        'bookings.Booking', on_delete=models.SET_NULL, null=True, blank=True,
        related_name='messages', help_text='Linked booking if applicable'
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Msg {self.id}: {self.sender.username} → {self.receiver.username}"

    class Meta:
        ordering = ['created_at']


class Notification(models.Model):
    """Notifications for users."""
    TYPE_CHOICES = [
        ('booking', 'Booking'),
        ('payment', 'Payment'),
        ('review', 'Review'),
        ('order', 'Order'),
        ('system', 'System'),
        ('message', 'Message'),
    ]
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='notifications')
    type = models.CharField(max_length=20, choices=TYPE_CHOICES)
    title = models.CharField(max_length=200)
    message = models.TextField()
    is_read = models.BooleanField(default=False)
    action_url = models.CharField(max_length=200, blank=True)
    extra_data = models.JSONField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Notification for {self.user.username}: {self.title}"

    class Meta:
        ordering = ['-created_at']


class Expense(models.Model):
    carpenter = models.ForeignKey(User, on_delete=models.CASCADE, related_name='expenses')
    category = models.CharField(max_length=50)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    date = models.DateField()
    notes = models.TextField(blank=True)

    def __str__(self):
        return f"{self.category} expense of ₹{self.amount} by {self.carpenter.username}"


class MaterialUsageLog(models.Model):
    inventory_item = models.ForeignKey(InventoryItem, on_delete=models.CASCADE, related_name='usage_logs')
    quantity = models.DecimalField(max_digits=10, decimal_places=2)
    project = models.CharField(max_length=150, blank=True)
    logged_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Used {self.quantity} {self.inventory_item.unit} of {self.inventory_item.name}"

