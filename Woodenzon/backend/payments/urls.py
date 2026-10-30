from django.urls import path
from . import views

urlpatterns = [
    path('', views.PaymentListView.as_view(), name='payment-list'),
    path('<int:pk>/', views.PaymentDetailView.as_view(), name='payment-detail'),
    path('create-order/', views.CreateRazorpayOrderView.as_view(), name='create-razorpay-order'),
    path('verify/', views.VerifyPaymentView.as_view(), name='verify-payment'),
    path('history/', views.payment_history, name='payment-history'),
    path('advertisements/', views.AdvertisementListView.as_view(), name='advertisement-list'),
    path('advertisements/<int:pk>/', views.AdvertisementDetailView.as_view(), name='advertisement-detail'),
    path('advertisements/active/', views.active_advertisements, name='active-advertisements'),
    path('earnings/', views.EarningListView.as_view(), name='earning-list'),
]

