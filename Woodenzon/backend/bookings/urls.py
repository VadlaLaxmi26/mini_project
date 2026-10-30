from django.urls import path
from . import views

urlpatterns = [
    path('', views.BookingListView.as_view(), name='booking-list'),
    path('<int:pk>/', views.BookingDetailView.as_view(), name='booking-detail'),
    path('<int:pk>/status/', views.BookingStatusUpdateView.as_view(), name='booking-status-update'),
    path('my-bookings/', views.carpenter_bookings, name='carpenter-bookings'),
    path('carpenter/', views.carpenter_bookings, name='carpenter-bookings-api'),
    path('reviews/', views.ReviewListView.as_view(), name='review-list'),
    path('reviews/<int:pk>/', views.ReviewDetailView.as_view(), name='review-detail'),
    path('reviews/carpenter/<int:carpenter_id>/', views.carpenter_reviews, name='carpenter-reviews'),
    path('reviews/<int:review_id>/reply/', views.reply_to_review, name='reply-to-review'),
    path('availability/', views.AvailabilityListView.as_view(), name='availability-list'),
    path('availability/<int:pk>/', views.AvailabilityDetailView.as_view(), name='availability-detail'),
    path('warranties/', views.WarrantyListCreateView.as_view(), name='warranty-list'),
    path('warranties/<int:pk>/claim/', views.WarrantyClaimView.as_view(), name='warranty-claim'),
    path('blocked-dates/', views.BlockedDateListCreateView.as_view(), name='blocked-dates-list'),
    path('visits/', views.VisitScheduleListCreateView.as_view(), name='visits-list'),
    
    # Wishlist endpoints
    path('wishlist/', views.WishlistListCreateView.as_view(), name='wishlist-list-create'),
    path('wishlist/<int:pk>/', views.WishlistDeleteView.as_view(), name='wishlist-delete'),
    path('wishlist/toggle/', views.WishlistToggleView.as_view(), name='wishlist-toggle'),

    # Timeline endpoints
    path('<int:booking_id>/timeline/', views.BookingTimelineListView.as_view(), name='booking-timeline'),
    path('timeline/<int:pk>/', views.BookingTimelineStepUpdateView.as_view(), name='booking-timeline-update'),

    # Appointment Slots endpoints
    path('appointments/', views.TimeSlotAppointmentListCreateView.as_view(), name='appointments-list-create'),

    # New Booking Premium sub-module endpoints
    path('cancel/', views.BookingCancelView.as_view(), name='booking-cancel-api'),
    path('review/', views.BookingReviewView.as_view(), name='booking-review-api'),
    path('chat/', views.BookingChatView.as_view(), name='booking-chat-api'),
    path('timeline-info/', views.BookingTimelineView.as_view(), name='booking-timeline-api'),
    path('invoice/', views.BookingInvoiceView.as_view(), name='booking-invoice-api'),
    path('notifications/', views.BookingNotificationsView.as_view(), name='booking-notifications-api'),
    path('payment-history/', views.BookingPaymentHistoryView.as_view(), name='booking-payment-history-api'),
    path('progress/', views.BookingProgressView.as_view(), name='booking-progress-api'),
    path('track/<str:tracking_id>/', views.TrackProductView.as_view(), name='track-product-api'),
    
    # Cart endpoints
    path('cart/', views.CartListCreateView.as_view(), name='cart-list-create-api'),
    path('cart/<int:pk>/', views.CartDetailView.as_view(), name='cart-detail-api'),
    path('cart/checkout/', views.CartCheckoutView.as_view(), name='cart-checkout-api'),
]



