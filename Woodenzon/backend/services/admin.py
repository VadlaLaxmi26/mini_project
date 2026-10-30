from django.contrib import admin
from .models import ServiceCategory, Service, ServiceRequest, FurnitureCatalog


@admin.register(ServiceCategory)
class ServiceCategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'is_active', 'created_at']
    list_filter = ['is_active']
    search_fields = ['name', 'description']


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ['name', 'category', 'base_price', 'is_available', 'is_featured']
    list_filter = ['is_available', 'is_featured', 'category']
    search_fields = ['name', 'description']


@admin.register(ServiceRequest)
class ServiceRequestAdmin(admin.ModelAdmin):
    list_display = ['title', 'customer', 'status', 'preferred_date', 'created_at']
    list_filter = ['status', 'created_at']
    search_fields = ['title', 'description', 'customer__username']
    raw_id_fields = ['customer', 'service']


@admin.register(FurnitureCatalog)
class FurnitureCatalogAdmin(admin.ModelAdmin):
    list_display = ['name', 'category', 'price', 'is_featured', 'created_at']
    list_filter = ['is_featured', 'category']
    search_fields = ['name', 'description']


from .models import Quotation, InspirationPost, DamageDetectionLog
admin.site.register(Quotation)
admin.site.register(InspirationPost)
admin.site.register(DamageDetectionLog)


