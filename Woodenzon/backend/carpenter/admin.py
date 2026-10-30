from django.contrib import admin
from .models import Product, ProductImage, ProductHistory, InventoryItem, Message, Notification, Expense, MaterialUsageLog

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ['id', 'name', 'carpenter', 'category', 'price', 'stock', 'status']
    list_filter = ['category', 'status']
    search_fields = ['name', 'description', 'carpenter__username']

@admin.register(InventoryItem)
class InventoryItemAdmin(admin.ModelAdmin):
    list_display = ['id', 'name', 'carpenter', 'category', 'quantity', 'unit', 'unit_price']
    list_filter = ['category']
    search_fields = ['name', 'supplier', 'carpenter__username']

admin.site.register(ProductImage)
admin.site.register(ProductHistory)
admin.site.register(Message)
admin.site.register(Notification)
admin.site.register(Expense)
admin.site.register(MaterialUsageLog)
