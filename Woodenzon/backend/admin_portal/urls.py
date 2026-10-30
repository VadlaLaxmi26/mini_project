from django.urls import path
from . import views

urlpatterns = [
    # Authentication
    path('auth/login/', views.AdminLoginView.as_view(), name='admin-login'),
    path('auth/me/', views.AdminMeView.as_view(), name='admin-me'),
    path('auth/change-password/', views.AdminChangePasswordView.as_view(), name='admin-change-password'),

    # Master Overview
    path('overview/', views.AdminMasterOverviewView.as_view(), name='admin-overview'),

    # Customer Management
    path('customers/', views.AdminCustomerListView.as_view(), name='admin-customers-list'),
    path('customers/<int:pk>/', views.AdminCustomerDetailView.as_view(), name='admin-customer-detail'),

    # Artisan Management
    path('artisans/', views.AdminArtisanListView.as_view(), name='admin-artisans-list'),

    # Product & Catalog Management
    path('products/', views.AdminProductManagementView.as_view(), name='admin-products-list'),
    path('products/<int:pk>/', views.AdminProductManagementView.as_view(), name='admin-product-detail'),

    # Orders Management
    path('orders/', views.AdminOrderManagementView.as_view(), name='admin-orders-list'),
    path('orders/<int:pk>/', views.AdminOrderManagementView.as_view(), name='admin-order-detail'),

    # Financials & Payouts
    path('payouts/', views.AdminPayoutManagementView.as_view(), name='admin-payouts'),

    # Complaints & Disputes Desk
    path('support-tickets/', views.AdminSupportTicketView.as_view(), name='admin-tickets-list'),
    path('support-tickets/<int:pk>/', views.AdminSupportTicketDetailView.as_view(), name='admin-ticket-detail'),

    # Security & Audit Logs
    path('security/audit-logs/', views.AdminSecurityAuditLogView.as_view(), name='admin-audit-logs'),

    # System Health
    path('system/health/', views.AdminSystemHealthView.as_view(), name='admin-system-health'),
]
