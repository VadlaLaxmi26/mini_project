from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Product, ProductImage, ProductHistory, InventoryItem, Message, Notification, Expense, MaterialUsageLog

User = get_user_model()


class UserMinimalSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'first_name', 'last_name', 'profile_image']


class ProductImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductImage
        fields = ['id', 'image', 'is_primary', 'uploaded_at']


class ProductSerializer(serializers.ModelSerializer):
    images = ProductImageSerializer(many=True, read_only=True)
    carpenter_details = UserMinimalSerializer(source='carpenter', read_only=True)

    class Meta:
        model = Product
        fields = [
            'id', 'carpenter', 'carpenter_details', 'name', 'description', 
            'category', 'material', 'price', 'stock', 'min_stock_alert', 
            'dimensions', 'weight_kg', 'delivery_days', 'is_customizable', 
            'tags', 'status', 'views', 'sales_count', 'images', 'created_at', 
            'updated_at'
        ]
        read_only_fields = ['carpenter', 'views', 'sales_count', 'status']

    def to_internal_value(self, data):
        # Handle stringified list from FormData upload
        if 'tags' in data and isinstance(data['tags'], str):
            import json
            try:
                if hasattr(data, 'copy'):
                    data = data.copy()
                data['tags'] = json.loads(data['tags'])
            except json.JSONDecodeError:
                pass
        return super().to_internal_value(data)


class ProductHistorySerializer(serializers.ModelSerializer):
    performed_by_details = UserMinimalSerializer(source='performed_by', read_only=True)

    class Meta:
        model = ProductHistory
        fields = [
            'id', 'product', 'action', 'details', 'old_value', 
            'new_value', 'performed_by', 'performed_by_details', 'created_at'
        ]


class InventoryItemSerializer(serializers.ModelSerializer):
    total_value = serializers.ReadOnlyField()
    stock_status = serializers.ReadOnlyField()

    class Meta:
        model = InventoryItem
        fields = [
            'id', 'carpenter', 'name', 'category', 'unit', 'quantity', 
            'min_stock', 'unit_price', 'supplier', 'notes', 
            'total_value', 'stock_status', 'last_restocked', 'created_at', 'updated_at'
        ]
        read_only_fields = ['carpenter']


class MessageSerializer(serializers.ModelSerializer):
    sender_details = UserMinimalSerializer(source='sender', read_only=True)
    receiver_details = UserMinimalSerializer(source='receiver', read_only=True)

    class Meta:
        model = Message
        fields = [
            'id', 'sender', 'sender_details', 'receiver', 'receiver_details', 
            'content', 'is_read', 'booking', 'created_at'
        ]
        read_only_fields = ['sender']


class NotificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notification
        fields = [
            'id', 'user', 'type', 'title', 'message', 
            'is_read', 'action_url', 'extra_data', 'created_at'
        ]
        read_only_fields = ['user']


class ExpenseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Expense
        fields = ['id', 'carpenter', 'category', 'amount', 'date', 'notes']
        read_only_fields = ['carpenter']


class MaterialUsageLogSerializer(serializers.ModelSerializer):
    item_name = serializers.CharField(source='inventory_item.name', read_only=True)

    class Meta:
        model = MaterialUsageLog
        fields = ['id', 'inventory_item', 'item_name', 'quantity', 'project', 'logged_at']
        read_only_fields = ['id', 'logged_at']

