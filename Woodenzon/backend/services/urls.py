from django.urls import path
from . import views

urlpatterns = [
    path('categories/', views.ServiceCategoryListView.as_view(), name='category-list'),
    path('categories/<int:pk>/', views.ServiceCategoryDetailView.as_view(), name='category-detail'),
    path('', views.ServiceListView.as_view(), name='service-list'),
    path('<int:pk>/', views.ServiceDetailView.as_view(), name='service-detail'),
    path('requests/create/', views.ServiceRequestCreateView.as_view(), name='service-request-create'),
    path('requests/', views.ServiceRequestListView.as_view(), name='service-request-list'),
    path('requests/my/', views.my_service_requests, name='my-service-requests'),
    path('requests/<int:pk>/', views.ServiceRequestDetailView.as_view(), name='service-request-detail'),
    path('catalog/', views.FurnitureCatalogListView.as_view(), name='catalog-list'),
    path('catalog/<int:pk>/', views.FurnitureCatalogDetailView.as_view(), name='catalog-detail'),
    path('quotations/', views.QuotationListCreateView.as_view(), name='quotation-list'),
    path('quotations/<int:pk>/', views.QuotationDetailView.as_view(), name='quotation-detail'),
    path('inspirations/', views.InspirationPostListCreateView.as_view(), name='inspiration-list'),
    path('inspirations/<int:pk>/like/', views.like_inspiration, name='like-inspiration'),
    path('scans/', views.DamageDetectionLogListCreateView.as_view(), name='damage-scan-list'),
    path('ai-recommendations/', views.AIRecommendationsView.as_view(), name='ai-recommendations'),
]


