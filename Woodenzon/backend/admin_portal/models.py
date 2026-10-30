import uuid
from django.db import models
from django.contrib.auth import get_user_model
from django.utils import timezone

User = get_user_model()


class AdminRole(models.TextChoices):
    SUPER_ADMIN = 'super_admin', 'Super Admin'
    OPERATIONS_ADMIN = 'operations_admin', 'Operations Admin'
    CATALOG_ADMIN = 'catalog_admin', 'Catalog Admin'
    VERIFICATION_ADMIN = 'verification_admin', 'Artisan Verification Admin'
    FINANCE_ADMIN = 'finance_admin', 'Finance Admin'
    SUPPORT_ADMIN = 'support_admin', 'Order & Support Admin'
    CONTENT_ADMIN = 'content_admin', 'Content & Marketing Admin'
    READ_ONLY_ADMIN = 'read_only_admin', 'Read-Only Admin'


class AdminStaff(models.Model):
    """
    Profile model for administrator staff with granular role-based permissions.
    """
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='admin_staff_profile')
    admin_role = models.CharField(max_length=30, choices=AdminRole.choices, default=AdminRole.SUPER_ADMIN)
    department = models.CharField(max_length=100, blank=True, default='Executive Management')
    phone = models.CharField(max_length=20, blank=True, default='')
    custom_permissions = models.JSONField(default=list, blank=True, help_text="List of granular capability strings")
    is_active_staff = models.BooleanField(default=True)
    force_password_change = models.BooleanField(default=False)
    last_login_ip = models.CharField(max_length=64, blank=True, default='')
    last_action_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Admin: {self.user.username} ({self.get_admin_role_display()})"


class AdminAuditLog(models.Model):
    """
    Immutable audit log for all administrative actions and security events.
    """
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    admin = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='admin_audit_logs')
    admin_username = models.CharField(max_length=150, blank=True)
    admin_role = models.CharField(max_length=50, blank=True)
    action = models.CharField(max_length=100, help_text="e.g., APPROVE_ARTISAN, UPDATE_ORDER, REFUND_ISSUED")
    module = models.CharField(max_length=100, help_text="e.g., verification, orders, finance, catalog")
    target_entity = models.CharField(max_length=100, blank=True)
    target_id = models.CharField(max_length=100, blank=True)
    old_state = models.JSONField(null=True, blank=True)
    new_state = models.JSONField(null=True, blank=True)
    reason = models.TextField(blank=True, default='')
    ip_address = models.CharField(max_length=64, blank=True, default='')
    user_agent = models.CharField(max_length=255, blank=True, default='')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"[{self.created_at.strftime('%Y-%m-%d %H:%M')}] {self.admin_username} -> {self.action} on {self.target_entity} #{self.target_id}"


class PlatformConfig(models.Model):
    """
    Global platform settings, commission percentages, GST, and business rules.
    """
    key = models.CharField(max_length=100, unique=True)
    value = models.JSONField(default=dict)
    description = models.CharField(max_length=255, blank=True)
    category = models.CharField(max_length=50, default='general')
    updated_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.key}: {self.value}"


class WoodSpecies(models.Model):
    """
    Registered authentic timber and solid wood species in Woodenzon catalog.
    """
    name = models.CharField(max_length=100, unique=True)
    botanical_name = models.CharField(max_length=150, blank=True, default='')
    origin = models.CharField(max_length=100, default='India / Southeast Asia')
    hardness_janka = models.CharField(max_length=50, blank=True, default='Medium-Hard')
    grain_characteristics = models.TextField(blank=True, default='Tight, interlocking natural wave grain')
    ideal_applications = models.TextField(blank=True, default='Dining Tables, Heavy Storage Beds, Pooja Mandirs')
    is_fsc_certified = models.BooleanField(default=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


class SupportTicket(models.Model):
    """
    Centralized complaints, disputes & customer support tickets.
    """
    PRIORITY_CHOICES = [
        ('low', 'Low'),
        ('medium', 'Medium'),
        ('high', 'High'),
        ('urgent', 'Urgent / Critical'),
    ]
    STATUS_CHOICES = [
        ('open', 'Open'),
        ('under_review', 'Under Review'),
        ('awaiting_customer', 'Awaiting Customer Response'),
        ('awaiting_artisan', 'Awaiting Artisan Response'),
        ('escalated', 'Escalated to Management'),
        ('resolved', 'Resolved'),
        ('refunded', 'Refund / Replacement Issued'),
        ('closed', 'Closed'),
    ]
    CATEGORY_CHOICES = [
        ('product_quality', 'Product Quality & Finish'),
        ('damaged_in_transit', 'Damaged in Transit / Shipping'),
        ('delivery_delay', 'Delivery Delay'),
        ('custom_design_dispute', 'Custom Commission Discrepancy'),
        ('warranty_claim', '10-Yr Timber Warranty Claim'),
        ('payment_issue', 'Payment / Refund Issue'),
        ('artisan_conduct', 'Artisan / Technician Conduct'),
        ('general_inquiry', 'General Service Inquiry'),
    ]

    ticket_number = models.CharField(max_length=30, unique=True)
    customer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='support_tickets')
    artisan = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='artisan_disputes')
    order_reference = models.CharField(max_length=100, blank=True, default='')
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES, default='product_quality')
    priority = models.CharField(max_length=20, choices=PRIORITY_CHOICES, default='medium')
    status = models.CharField(max_length=30, choices=STATUS_CHOICES, default='open')
    subject = models.CharField(max_length=255)
    description = models.TextField()
    attachments = models.JSONField(default=list, blank=True)
    assigned_admin = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='assigned_tickets')
    resolution_summary = models.TextField(blank=True, default='')
    refund_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"[{self.ticket_number}] {self.subject} ({self.get_status_display()})"


class SupportTicketMessage(models.Model):
    """
    Message thread entries on support tickets & disputes.
    """
    ticket = models.ForeignKey(SupportTicket, on_delete=models.CASCADE, related_name='messages')
    sender = models.ForeignKey(User, on_delete=models.CASCADE)
    message = models.TextField()
    is_internal_note = models.BooleanField(default=False, help_text="Visible only to administrators")
    attachment_url = models.CharField(max_length=500, blank=True, default='')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['created_at']


class ArtisanPayout(models.Model):
    """
    Artisan payout settlement ledger.
    """
    STATUS_CHOICES = [
        ('pending', 'Pending Approval'),
        ('processing', 'Processing in Bank Queue'),
        ('approved', 'Approved'),
        ('completed', 'Settled & Completed'),
        ('rejected', 'Rejected / On Hold'),
    ]
    payout_ref = models.CharField(max_length=40, unique=True)
    carpenter = models.ForeignKey(User, on_delete=models.CASCADE, related_name='payout_records')
    amount_requested = models.DecimalField(max_digits=12, decimal_places=2)
    platform_commission = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    gst_tds_deducted = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    net_payout_amount = models.DecimalField(max_digits=12, decimal_places=2)
    payout_method = models.CharField(max_length=20, default='UPI', choices=[('UPI', 'UPI Direct'), ('NEFT', 'Bank NEFT/RTGS'), ('IMPS', 'IMPS Express')])
    payout_destination_masked = models.CharField(max_length=100, default='HDFC Bank •••• 8842')
    upi_id = models.CharField(max_length=100, blank=True, default='')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    utr_transaction_number = models.CharField(max_length=100, blank=True, default='')
    admin_notes = models.TextField(blank=True, default='')
    reviewed_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='reviewed_payouts')
    created_at = models.DateTimeField(auto_now_add=True)
    settled_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"Payout {self.payout_ref} - {self.carpenter.username} - ₹{self.net_payout_amount} ({self.status})"


class WarrantyClaim(models.Model):
    """
    10-Year Solid Hardwood Structural Warranty claim management.
    """
    STATUS_CHOICES = [
        ('submitted', 'Claim Submitted'),
        ('under_inspection', 'Carpentry Technical Inspection'),
        ('approved_replacement', 'Approved for Free Replacement'),
        ('approved_restoration', 'Approved for Workshop Restoration'),
        ('rejected', 'Claim Rejected (Accidental / Non-Covered)'),
        ('resolved', 'Warranty Completed & Closed'),
    ]
    claim_id = models.CharField(max_length=30, unique=True)
    customer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='warranty_claims')
    carpenter = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='warranties_serviced')
    product_name = models.CharField(max_length=200)
    order_id = models.CharField(max_length=100, blank=True, default='')
    wood_species = models.CharField(max_length=100, blank=True, default='Burma Teak')
    issue_type = models.CharField(max_length=100, default='Termite / Structural Joint Sagging')
    description = models.TextField()
    photos = models.JSONField(default=list, blank=True)
    status = models.CharField(max_length=30, choices=STATUS_CHOICES, default='submitted')
    artisan_notes = models.TextField(blank=True, default='')
    admin_verdict = models.TextField(blank=True, default='')
    warranty_valid_until = models.DateField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    resolved_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"Warranty #{self.claim_id}: {self.product_name} ({self.status})"


class PromotionCoupon(models.Model):
    """
    Discount coupons, seasonal flash promotions and marketing campaigns.
    """
    DISCOUNT_TYPES = [
        ('percentage', 'Percentage Discount (%)'),
        ('flat', 'Flat Rupee Off (₹)'),
        ('free_shipping', 'Free White-Glove Installation'),
    ]
    code = models.CharField(max_length=30, unique=True)
    title = models.CharField(max_length=150)
    discount_type = models.CharField(max_length=20, choices=DISCOUNT_TYPES, default='percentage')
    discount_value = models.DecimalField(max_digits=10, decimal_places=2, default=10)
    min_order_amount = models.DecimalField(max_digits=10, decimal_places=2, default=5000)
    max_discount_amount = models.DecimalField(max_digits=10, decimal_places=2, default=2500)
    usage_limit = models.IntegerField(default=500)
    times_used = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)
    valid_from = models.DateTimeField(default=timezone.now)
    valid_until = models.DateTimeField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Coupon: {self.code} ({self.discount_value}{'%' if self.discount_type=='percentage' else '₹'})"


class HomepageBanner(models.Model):
    """
    CMS banner and hero campaign management.
    """
    title = models.CharField(max_length=200)
    subtitle = models.CharField(max_length=255, blank=True, default='')
    cta_text = models.CharField(max_length=50, default='Explore Heirloom Craft')
    cta_url = models.CharField(max_length=255, default='/shop')
    image_url = models.CharField(max_length=500)
    priority = models.IntegerField(default=1)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['priority', '-created_at']

    def __str__(self):
        return self.title
