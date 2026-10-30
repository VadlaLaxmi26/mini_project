from rest_framework import serializers
from .models import ServiceCategory, Service, ServiceRequest, FurnitureCatalog, Quotation, InspirationPost, DamageDetectionLog


class ServiceCategorySerializer(serializers.ModelSerializer):
    """
    Serializer for ServiceCategory model.
    """
    class Meta:
        model = ServiceCategory
        fields = ['id', 'name', 'description', 'icon', 'image', 'is_active', 'created_at']


class ServiceSerializer(serializers.ModelSerializer):
    """
    Serializer for Service model.
    """
    category_name = serializers.CharField(source='category.name', read_only=True)
    
    class Meta:
        model = Service
        fields = ['id', 'category', 'category_name', 'name', 'description', 
                  'base_price', 'image', 'duration_estimate', 'is_available', 
                  'is_featured', 'created_at', 'updated_at']


class ServiceRequestSerializer(serializers.ModelSerializer):
    """
    Serializer for ServiceRequest model.
    """
    customer_name = serializers.CharField(source='customer.get_full_name', read_only=True)
    service_name = serializers.CharField(source='service.name', read_only=True)
    
    class Meta:
        model = ServiceRequest
        fields = ['id', 'customer', 'customer_name', 'service', 'service_name',
                  'title', 'description', 'address', 'preferred_date',
                  'budget_min', 'budget_max', 'images', 'status', 
                  'created_at', 'updated_at']
        read_only_fields = ['id', 'customer', 'status', 'created_at', 'updated_at']


class FurnitureCatalogSerializer(serializers.ModelSerializer):
    """
    Serializer for FurnitureCatalog model.
    """
    category_name = serializers.CharField(source='category.name', read_only=True)
    
    class Meta:
        model = FurnitureCatalog
        fields = ['id', 'name', 'description', 'category', 'category_name',
                  'image', 'image_url', 'price', 'dimensions', 'material', 
                  'customization_available', 'is_featured', 'created_at']


class QuotationSerializer(serializers.ModelSerializer):
    carpenter_name = serializers.CharField(source='carpenter.get_full_name', read_only=True)
    request_title = serializers.CharField(source='service_request.title', read_only=True)

    class Meta:
        model = Quotation
        fields = ['id', 'service_request', 'request_title', 'carpenter', 'carpenter_name', 'price', 'duration', 'warranty', 'status', 'counter_price']
        read_only_fields = ['id']


class InspirationPostSerializer(serializers.ModelSerializer):
    customer_name = serializers.CharField(source='customer.get_full_name', read_only=True)
    has_liked = serializers.SerializerMethodField()

    class Meta:
        model = InspirationPost
        fields = ['id', 'customer', 'customer_name', 'title', 'category', 'wood', 'emoji', 'image_url', 'likes', 'has_liked', 'created_at']
        read_only_fields = ['customer', 'likes', 'created_at']

    def get_has_liked(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return obj.liked_by.filter(id=request.user.id).exists()
        return False


class DamageDetectionLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = DamageDetectionLog
        fields = ['id', 'user', 'damage_level', 'estimated_cost', 'suggested_action', 'created_at']
        read_only_fields = ['user', 'created_at']


