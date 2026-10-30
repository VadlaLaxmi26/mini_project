from rest_framework import generics, permissions, status
from rest_framework.views import APIView
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.db.models import Q
from .models import ServiceCategory, Service, ServiceRequest, FurnitureCatalog
from .serializers import (
    ServiceCategorySerializer, ServiceSerializer, 
    ServiceRequestSerializer, FurnitureCatalogSerializer
)


class ServiceCategoryListView(generics.ListAPIView):
    """
    API endpoint to list all service categories.
    """
    queryset = ServiceCategory.objects.filter(is_active=True)
    serializer_class = ServiceCategorySerializer
    permission_classes = [permissions.AllowAny]


class ServiceCategoryDetailView(generics.RetrieveAPIView):
    """
    API endpoint to get a service category details.
    """
    queryset = ServiceCategory.objects.filter(is_active=True)
    serializer_class = ServiceCategorySerializer
    permission_classes = [permissions.AllowAny]


class ServiceListView(generics.ListAPIView):
    """
    API endpoint to list all services.
    """
    queryset = Service.objects.filter(is_available=True)
    serializer_class = ServiceSerializer
    permission_classes = [permissions.AllowAny]
    
    def get_queryset(self):
        queryset = super().get_queryset()
        category_id = self.request.query_params.get('category')
        featured = self.request.query_params.get('featured')
        
        if category_id:
            queryset = queryset.filter(category_id=category_id)
        if featured:
            queryset = queryset.filter(is_featured=True)
        
        return queryset


class ServiceDetailView(generics.RetrieveAPIView):
    """
    API endpoint to get service details.
    """
    queryset = Service.objects.filter(is_available=True)
    serializer_class = ServiceSerializer
    permission_classes = [permissions.AllowAny]


class ServiceRequestCreateView(generics.CreateAPIView):
    """
    API endpoint to create a service request.
    """
    serializer_class = ServiceRequestSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def perform_create(self, serializer):
        serializer.save(customer=self.request.user)


class ServiceRequestListView(generics.ListAPIView):
    """
    API endpoint to list service requests for current user.
    """
    serializer_class = ServiceRequestSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        user = self.request.user
        if user.role == 'customer':
            return ServiceRequest.objects.filter(customer=user)
        elif user.role == 'carpenter':
            return ServiceRequest.objects.all()
        return ServiceRequest.objects.none()


class ServiceRequestDetailView(generics.RetrieveUpdateAPIView):
    """
    API endpoint to get/update a service request.
    """
    serializer_class = ServiceRequestSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        user = self.request.user
        if user.role == 'customer':
            return ServiceRequest.objects.filter(customer=user)
        return ServiceRequest.objects.all()


class FurnitureCatalogListView(generics.ListAPIView):
    """
    API endpoint to list furniture catalog with search, category, material, and price filtering.
    """
    queryset = FurnitureCatalog.objects.all()
    serializer_class = FurnitureCatalogSerializer
    permission_classes = [permissions.AllowAny]
    
    def get_queryset(self):
        queryset = super().get_queryset()
        
        # Category Filter
        category = self.request.query_params.get('category')
        if category and category != 'all':
            if category.isdigit():
                queryset = queryset.filter(category_id=category)
            else:
                queryset = queryset.filter(category__name__iexact=category)
                
        # Price Filter
        min_price = self.request.query_params.get('min_price')
        max_price = self.request.query_params.get('max_price')
        if min_price:
            queryset = queryset.filter(price__gte=min_price)
        if max_price:
            queryset = queryset.filter(price__lte=max_price)
            
        # Material / Wood Type Filter
        material = self.request.query_params.get('material')
        if material and material != 'all':
            queryset = queryset.filter(material__icontains=material)
            
        # Search Filter
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(name__icontains=search) | Q(description__icontains=search)
            )
            
        # Featured Filter
        featured = self.request.query_params.get('featured')
        if featured:
            queryset = queryset.filter(is_featured=True)
            
        return queryset


class AIRecommendationsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        room = request.query_params.get('room', '')
        style = request.query_params.get('style', '')
        wood = request.query_params.get('wood', '')

        # Filter catalog items loosely matching criteria
        catalog_qs = FurnitureCatalog.objects.all()
        if room:
            catalog_qs = catalog_qs.filter(Q(category__name__icontains=room) | Q(name__icontains=room) | Q(description__icontains=room))
        if wood:
            catalog_qs = catalog_qs.filter(Q(material__icontains=wood) | Q(name__icontains=wood) | Q(description__icontains=wood))

        if not catalog_qs.exists():
            catalog_qs = FurnitureCatalog.objects.filter(is_featured=True)
            if not catalog_qs.exists():
                catalog_qs = FurnitureCatalog.objects.all()

        catalog_items = catalog_qs[:3]
        items_serialized = FurnitureCatalogSerializer(catalog_items, many=True).data

        advice = {
            'combination': f"{wood or 'Burmese Teak'} wood with elegant matte finish fits perfectly with {style or 'Modern Minimalist'} style.",
            'woodMatch': f"{wood or 'Teak'} matches wonderfully with brass fittings and light ambient LED strips.",
            'saving': f"Opt for premium engineered boards for drawers to save up to 15% without structural compromises.",
            'trends': f"Fluted wall patterns and hidden handles are the trending custom choices for {room or 'this room'} configurations."
        }

        return Response({
            'recommendations': items_serialized,
            'advice': advice
        })


class FurnitureCatalogDetailView(generics.RetrieveAPIView):
    """
    API endpoint to get furniture catalog details.
    """
    queryset = FurnitureCatalog.objects.all()
    serializer_class = FurnitureCatalogSerializer
    permission_classes = [permissions.AllowAny]


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def my_service_requests(request):
    """
    Get service requests for the authenticated user.
    """
    if request.user.role == 'customer':
        requests = ServiceRequest.objects.filter(customer=request.user)
    else:
        requests = ServiceRequest.objects.all()
    
    serializer = ServiceRequestSerializer(requests, many=True)
    return Response(serializer.data)


class QuotationListCreateView(generics.ListCreateAPIView):
    permission_classes = [permissions.IsAuthenticated]

    def get_serializer_class(self):
        from .serializers import QuotationSerializer
        return QuotationSerializer

    def get_queryset(self):
        from .models import Quotation
        user = self.request.user
        if user.role == 'customer':
            return Quotation.objects.filter(service_request__customer=user)
        return Quotation.objects.filter(carpenter=user)

    def perform_create(self, serializer):
        serializer.save(carpenter=self.request.user)


class QuotationDetailView(generics.RetrieveUpdateAPIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def get_serializer_class(self):
        from .serializers import QuotationSerializer
        return QuotationSerializer

    def get_queryset(self):
        from .models import Quotation
        return Quotation.objects.all()


from rest_framework.pagination import PageNumberPagination
from rest_framework.response import Response

class InspirationPagination(PageNumberPagination):
    page_size = 15
    page_size_query_param = 'limit'
    max_page_size = 100

    def get_paginated_response(self, data):
        return Response({
            'count': self.page.paginator.count,
            'total_pages': self.page.paginator.num_pages,
            'current_page': self.page.number,
            'next': self.get_next_link(),
            'previous': self.get_previous_link(),
            'results': data
        })

class InspirationPostListCreateView(generics.ListCreateAPIView):
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    pagination_class = InspirationPagination

    def get_serializer_class(self):
        from .serializers import InspirationPostSerializer
        return InspirationPostSerializer

    def get_queryset(self):
        from .models import InspirationPost
        queryset = InspirationPost.objects.all().order_by('-id')
        
        # Category Filter
        category = self.request.query_params.get('category', None)
        if category and category != 'All':
            queryset = queryset.filter(category=category)
            
        return queryset

    def perform_create(self, serializer):
        serializer.save(customer=self.request.user)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def like_inspiration(request, pk):
    from .models import InspirationPost
    post = get_object_or_404(InspirationPost, pk=pk)
    if post.liked_by.filter(id=request.user.id).exists():
        post.liked_by.remove(request.user)
        post.likes = max(0, post.likes - 1)
        post.save()
        return Response({'liked': False, 'likes': post.likes}, status=status.HTTP_200_OK)
    else:
        post.liked_by.add(request.user)
        post.likes += 1
        post.save()
        return Response({'liked': True, 'likes': post.likes}, status=status.HTTP_200_OK)


class DamageDetectionLogListCreateView(generics.ListCreateAPIView):
    permission_classes = [permissions.IsAuthenticated]

    def get_serializer_class(self):
        from .serializers import DamageDetectionLogSerializer
        return DamageDetectionLogSerializer

    def get_queryset(self):
        from .models import DamageDetectionLog
        return DamageDetectionLog.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


