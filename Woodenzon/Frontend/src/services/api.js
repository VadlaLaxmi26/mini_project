
import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isAuthEndpoint = error.config?.url?.includes('/users/login/') || 
                           error.config?.url?.includes('/users/register/') || 
                           error.config?.url?.includes('/users/verify-otp/') || 
                           error.config?.url?.includes('/users/send-otp/');

    // Only clear token if an authenticated endpoint fails with invalid token, never on auth/login submissions
    if (error.response?.status === 401 && !isAuthEndpoint) {
      const token = localStorage.getItem('token');
      if (token) {
        // Token has expired on an authenticated call
        console.warn('Session expired. Please log in again.');
      }
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data) => api.post('/users/register/', data),

  login: (credentials) => api.post('/users/login/', credentials),

  logout: () => api.post('/users/logout/'),

  getCurrentUser: () => api.get('/users/me/'),

  updateProfile: (data) => api.patch('/users/profile/', data),

  changePassword: (data) => api.post('/users/change-password/', data),

  updateProfileImage: (formData) => api.patch('/users/profile/', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),

  forgotPassword: (data) => api.post('/users/forgot-password/', data),

  resetPassword: (data) => api.post('/users/reset-password/', data),

  sendOTP: (data) => api.post('/users/send-otp/', data),

  verifyOTP: (data) => api.post('/users/verify-otp/', data),

  resendOTP: (email) => api.post('/users/send-otp/', { email, purpose: 'registration' }),

  // Dashboard works for all roles - returns role-specific data from backend
  getDashboard: () => api.get('/users/dashboard/'),

  // Account Management & Privacy Extensions
  deleteAccount: (data) => api.post('/users/delete-account/', data),
  exportUserData: () => api.get('/users/export-data/'),
  getSessions: () => api.get('/users/sessions/'),
  revokeOtherSessions: () => api.post('/users/sessions/'),
  getPreferences: () => api.get('/users/preferences/'),
  updatePreferences: (data) => api.patch('/users/preferences/', data),
  getMembership: () => api.get('/users/membership/'),
  updateMembership: (data) => api.post('/users/membership/', data),
};

// Users API
export const usersAPI = {
  getCarpenters: () => api.get('/users/carpenters/'),

  getCarpenterProfile: (id) => api.get(`/users/carpenters/${id}/`),

  updateCarpenterProfile: (data) => api.patch('/users/me/', data),

  contactQuery: (data) => api.post('/users/contact/', data),

  submitArtisanVerification: (formData) => api.post('/users/artisan-verification/submit/', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),

  getAdminArtisanVerifications: (params) => api.get('/users/admin/artisan-verifications/', { params }),

  adminArtisanAction: (id, data) => api.post(`/users/admin/artisan-verifications/${id}/action/`, data),
};

// Services API
export const servicesAPI = {
  getCategories: () => api.get('/services/categories/'),

  getServices: (params) => api.get('/services/', { params }),

  getFeaturedServices: () => api.get('/services/?featured=true'),

  getServiceDetails: (id) => api.get(`/services/${id}/`),

  createServiceRequest: (data) => api.post('/services/requests/create/', data),

  getMyRequests: () => api.get('/services/requests/my/'),

  getCatalog: (params) => api.get('/services/catalog/', { params }),

  getCatalogDetails: (id) => api.get(`/services/catalog/${id}/`),

  getInspirations: (params) => api.get('/services/inspirations/', { params }),

  likeInspiration: (id) => api.post(`/services/inspirations/${id}/like/`),

  createInspiration: (data) => api.post('/services/inspirations/', data),
};

// Bookings API
export const bookingsAPI = {
  createBooking: (data) => api.post('/bookings/', data),

  getMyBookings: () => api.get('/bookings/'),

  getBookingDetails: (id) => api.get(`/bookings/${id}/`),

  updateBooking: (id, data) => api.patch(`/bookings/${id}/`, data),

  updateBookingStatus: (id, status) => api.patch(`/bookings/${id}/status/`, { status }),

  cancelBooking: (id) => api.patch(`/bookings/${id}/status/`, { status: 'cancelled' }),

  getAllBookings: () => api.get('/bookings/all/'),

  getAllRequests: () => api.get('/bookings/all/'),

  getCarpenterBookings: () => api.get('/bookings/carpenter/'),
};

// Payments API
export const paymentsAPI = {
  createOrder: (data) => api.post('/payments/create-order/', data),

  verifyPayment: (data) => api.post('/payments/verify/', data),

  getPaymentHistory: () => api.get('/payments/history/'),

  getEarnings: () => api.get('/payments/earnings/'),

  getPayments: () => api.get('/payments/'),
};

// Service Requests API
export const serviceRequestsAPI = {
  getMyRequests: () => api.get('/services/requests/my/'),

  createRequest: (data) => api.post('/services/requests/create/', data),
};

// Reviews API
export const reviewsAPI = {
  createReview: (data) => api.post('/services/reviews/', data),

  getServiceReviews: (serviceId) => api.get(`/services/${serviceId}/reviews/`),

  getCarpenterReviews: (carpenterId) => api.get(`/users/carpenters/${carpenterId}/reviews/`),

  replyToReview: (reviewId, reply) => api.post(`/bookings/reviews/${reviewId}/reply/`, { reply }),
};

// Carpenter Specific Dashboard API
export const carpenterAPI = {
  getProducts: (params) => api.get('/carpenter/products/', { params }),

  createProduct: (data) => api.post('/carpenter/products/', data),

  updateProduct: (id, data) => api.patch(`/carpenter/products/${id}/`, data),

  deleteProduct: (id) => api.delete(`/carpenter/products/${id}/`),

  getProductHistory: (params) => api.get('/carpenter/products/history/', { params }),

  getInventory: (params) => api.get('/carpenter/inventory/', { params }),

  createInventoryItem: (data) => api.post('/carpenter/inventory/', data),

  updateInventoryItem: (id, data) => api.patch(`/carpenter/inventory/${id}/`, data),

  deleteInventoryItem: (id) => api.delete(`/carpenter/inventory/${id}/`),

  getChatContacts: () => api.get('/carpenter/messages/contacts/'),

  getChatHistory: (contactId) => api.get(`/carpenter/messages/history/${contactId}/`),

  sendMessage: (data) => api.post('/carpenter/messages/send/', data),

  getNotifications: () => api.get('/carpenter/notifications/'),

  markNotificationRead: (id) => api.post(`/carpenter/notifications/${id}/read/`),

  markAllNotificationsRead: () => api.post('/carpenter/notifications/mark-all-read/'),

  deleteNotification: (id) => api.delete(`/carpenter/notifications/${id}/delete/`),

  getDashboardStats: () => api.get('/carpenter/dashboard/stats/'),

  getCustomers: () => api.get('/carpenter/customers/'),

  getRevenueAnalytics: () => api.get('/carpenter/analytics/'),
};

export const wishlistAPI = {
  getWishlist: () => api.get('/bookings/wishlist/'),
  addToWishlist: (data) => api.post('/bookings/wishlist/', data),
  removeFromWishlist: (id) => api.delete(`/bookings/wishlist/${id}/`),
  toggleWishlist: (furnitureId) => api.post('/bookings/wishlist/toggle/', { furniture: furnitureId }),
};

export const timelineAPI = {
  getTimelineSteps: (bookingId) => api.get(`/bookings/${bookingId}/timeline/`),
  updateTimelineStep: (stepId, data) => api.patch(`/bookings/timeline/${stepId}/`, data),
};

export const appointmentAPI = {
  bookTimeSlot: (data) => api.post('/bookings/appointments/', data),
  getAppointments: () => api.get('/bookings/appointments/'),
};

export const addressAPI = {
  getAddresses: () => api.get('/users/addresses/'),
  addAddress: (data) => api.post('/users/addresses/', data),
  createAddress: (data) => api.post('/users/addresses/', data),
  updateAddress: (id, data) => api.patch(`/users/addresses/${id}/`, data),
  deleteAddress: (id) => api.delete(`/users/addresses/${id}/`),
};

export const cardAPI = {
  getCards: () => api.get('/users/cards/'),
  addCard: (data) => api.post('/users/cards/', data),
  deleteCard: (id) => api.delete(`/users/cards/${id}/`),
};

export const inventoryAPI = {
  getInventory: () => api.get('/users/inventory/'),
  addInventoryItem: (data) => api.post('/users/inventory/', data),
  deleteInventoryItem: (id) => api.delete(`/users/inventory/${id}/`),
};

export const loyaltyAPI = {
  getProfile: () => api.get('/users/loyalty/'),
  scratchCard: () => api.post('/users/loyalty/scratch/'),
};

export const scanAPI = {
  getScans: () => api.get('/services/scans/'),
  uploadScan: (data) => api.post('/services/scans/', data),
};

export const aiAPI = {
  getAIRecommendations: (params) => api.get('/services/ai-recommendations/', { params }),
};

export const trackingAPI = {
  trackOrder: (trackingId) => api.get(`/bookings/track/${trackingId}/`),
};

export const cartAPI = {
  getCart: () => api.get('/bookings/cart/'),
  addToCart: (data) => api.post('/bookings/cart/', data),
  updateCartItem: (id, data) => api.patch(`/bookings/cart/${id}/`, data),
  removeFromCart: (id) => api.delete(`/bookings/cart/${id}/`),
  checkout: (data) => api.post('/bookings/cart/checkout/', data),
};

export const consultationsAPI = {
  getConsultations: () => api.get('/users/consultations/'),
  createConsultation: (data) => api.post('/users/consultations/', data),
  updateConsultation: (id, data) => api.patch(`/users/consultations/${id}/`, data),
};

// Woodenzon Super Admin & Marketplace Control API
export const adminAPI = {
  login: (data) => api.post('/admin/auth/login/', data),
  getMe: () => api.get('/admin/auth/me/'),
  changePassword: (data) => api.post('/admin/auth/change-password/', data),
  getOverview: () => api.get('/admin/overview/'),
  getCustomers: (params) => api.get('/admin/customers/', { params }),
  getCustomerDetail: (id) => api.get(`/admin/customers/${id}/`),
  updateCustomer: (id, data) => api.patch(`/admin/customers/${id}/`, data),
  getArtisans: (params) => api.get('/admin/artisans/', { params }),
  getProducts: (params) => api.get('/admin/products/', { params }),
  updateProductStatus: (id, data) => api.patch(`/admin/products/${id}/`, data),
  getOrders: (params) => api.get('/admin/orders/', { params }),
  updateOrderStatus: (id, data) => api.patch(`/admin/orders/${id}/`, data),
  getPayouts: (params) => api.get('/admin/payouts/', { params }),
  processPayout: (data) => api.post('/admin/payouts/', data),
  getSupportTickets: (params) => api.get('/admin/support-tickets/', { params }),
  updateSupportTicket: (id, data) => api.patch(`/admin/support-tickets/${id}/`, data),
  getAuditLogs: (params) => api.get('/admin/security/audit-logs/', { params }),
  getSystemHealth: () => api.get('/admin/system/health/'),
};

export default api;



