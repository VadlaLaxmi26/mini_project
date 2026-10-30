from django.urls import path
from bookings.views import carpenter_reviews
from .views import (
    LoginView, 
    RegisterView, 
    LogoutView,
    ForgotPasswordView,
    ResetPasswordView,
    ChangePasswordView,
    CurrentUserView,
    UpdateProfileView,
    DashboardView,
    CarpentersListView,
    SendOTPView,
    VerifyOTPView,
    AddressBookListCreateView,
    SavedCardListCreateView,
    LoyaltyProfileDetailView,
    ScratchCardView,
    FurnitureInventoryListCreateView,
    DesignBoardListCreateView,
    HelperListCreateView,
    ContactQueryView,
    AddressBookDetailView,
    SavedCardDetailView,
    FurnitureInventoryDetailView,
    DesignBoardDetailView,
    ArtisanConsultationListCreateView,
    ArtisanConsultationDetailView,
    ArtisanVerificationSubmitView,
    AdminArtisanVerificationListView,
    AdminArtisanVerificationActionView,
    ArtisanVerifyActionTokenView,
    DeleteAccountView,
    ExportUserDataView,
    UserSessionsView,
    UserPreferencesView,
    UserMembershipView
)

urlpatterns = [
    # Auth endpoints
    path('login/', LoginView.as_view(), name='login'),
    path('register/', RegisterView.as_view(), name='register'),
    path('logout/', LogoutView.as_view(), name='logout'),
    
    # OTP endpoints
    path('send-otp/', SendOTPView.as_view(), name='send-otp'),
    path('verify-otp/', VerifyOTPView.as_view(), name='verify-otp'),
    
    # Password endpoints
    path('forgot-password/', ForgotPasswordView.as_view(), name='forgot-password'),
    path('reset-password/', ResetPasswordView.as_view(), name='reset-password'),
    path('change-password/', ChangePasswordView.as_view(), name='change-password'),
    
    # User endpoints
    path('me/', CurrentUserView.as_view(), name='current-user'),
    path('profile/', UpdateProfileView.as_view(), name='update-profile'),
    path('dashboard/', DashboardView.as_view(), name='dashboard'),
    path('delete-account/', DeleteAccountView.as_view(), name='delete-account'),
    path('export-data/', ExportUserDataView.as_view(), name='export-data'),
    path('sessions/', UserSessionsView.as_view(), name='user-sessions'),
    path('preferences/', UserPreferencesView.as_view(), name='user-preferences'),
    path('membership/', UserMembershipView.as_view(), name='user-membership'),
    
    # Carpenter & Artisan endpoints
    path('carpenters/', CarpentersListView.as_view(), name='carpenters-list'),
    path('carpenters/<int:carpenter_id>/reviews/', carpenter_reviews, name='carpenter-reviews'),
    path('artisan-verification/submit/', ArtisanVerificationSubmitView.as_view(), name='artisan-verification-submit'),
    path('admin/artisan-verifications/', AdminArtisanVerificationListView.as_view(), name='admin-artisan-verifications'),
    path('admin/artisan-verifications/<int:pk>/action/', AdminArtisanVerificationActionView.as_view(), name='admin-artisan-verification-action'),
    path('artisan-verify-action/', ArtisanVerifyActionTokenView.as_view(), name='artisan-verify-action-token'),
    
    # Extensions endpoints
    path('addresses/', AddressBookListCreateView.as_view(), name='addresses-list'),
    path('addresses/<int:pk>/', AddressBookDetailView.as_view(), name='address-detail'),
    path('cards/', SavedCardListCreateView.as_view(), name='cards-list'),
    path('cards/<int:pk>/', SavedCardDetailView.as_view(), name='card-detail'),
    path('loyalty/', LoyaltyProfileDetailView.as_view(), name='loyalty-detail'),
    path('loyalty/scratch/', ScratchCardView.as_view(), name='loyalty-scratch'),
    path('inventory/', FurnitureInventoryListCreateView.as_view(), name='inventory-list'),
    path('inventory/<int:pk>/', FurnitureInventoryDetailView.as_view(), name='inventory-detail'),
    path('boards/', DesignBoardListCreateView.as_view(), name='boards-list'),
    path('boards/<int:pk>/', DesignBoardDetailView.as_view(), name='board-detail'),
    path('contact/', ContactQueryView.as_view(), name='contact-query'),
    
    # Artisan Consultations
    path('consultations/', ArtisanConsultationListCreateView.as_view(), name='consultations-list-create'),
    path('consultations/<int:pk>/', ArtisanConsultationDetailView.as_view(), name='consultation-detail'),
]



