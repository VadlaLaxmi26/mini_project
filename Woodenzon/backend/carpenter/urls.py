from django.urls import path
from . import views

urlpatterns = [
    # Products
    path('products/', views.ProductListCreateView.as_view(), name='product-list-create'),
    path('products/<int:pk>/', views.ProductDetailUpdateDeleteView.as_view(), name='product-detail-update-delete'),
    path('products/history/', views.ProductHistoryListView.as_view(), name='product-history-list'),

    # Inventory
    path('inventory/', views.InventoryListCreateView.as_view(), name='inventory-list-create'),
    path('inventory/<int:pk>/', views.InventoryDetailUpdateDeleteView.as_view(), name='inventory-detail-update-delete'),

    # Messages/Chat
    path('messages/contacts/', views.ChatContactsListView.as_view(), name='chat-contacts-list'),
    path('messages/history/<int:contact_id>/', views.MessageHistoryView.as_view(), name='message-history'),
    path('messages/send/', views.SendMessageView.as_view(), name='send-message'),

    # Notifications
    path('notifications/', views.NotificationListView.as_view(), name='notification-list'),
    path('notifications/<int:pk>/read/', views.NotificationMarkReadView.as_view(), name='notification-mark-read'),
    path('notifications/mark-all-read/', views.NotificationMarkAllReadView.as_view(), name='notification-mark-all-read'),
    path('notifications/<int:pk>/delete/', views.NotificationDeleteView.as_view(), name='notification-delete'),

    # Dashboard & Analytics
    path('dashboard/stats/', views.CarpenterDashboardStatsView.as_view(), name='carpenter-dashboard-stats'),
    path('customers/', views.CarpenterCustomersView.as_view(), name='carpenter-customers'),
    path('analytics/', views.CarpenterRevenueAnalyticsView.as_view(), name='carpenter-analytics'),
    
    # Extensions
    path('expenses/', views.ExpenseListCreateView.as_view(), name='expense-list-create'),
    path('inventory/usage/', views.MaterialUsageLogListCreateView.as_view(), name='material-usage-log'),
]

