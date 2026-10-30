"""
URL configuration for Woodly project.
"""
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.http import JsonResponse

def api_root(request):
    return JsonResponse({
        'message': 'Wudura Backend REST API is running successfully.',
        'brand': 'Wudura - Solid Hardwood & Wrought Iron Fusion',
        'frontend_url': 'http://localhost:3000',
        'admin_url': 'http://localhost:8000/admin/',
        'endpoints': {
            'users': '/api/users/',
            'services': '/api/services/',
            'bookings': '/api/bookings/',
            'payments': '/api/payments/',
            'carpenter': '/api/carpenter/',
            'admin': '/api/admin/',
        }
    })

urlpatterns = [
    path('', api_root, name='api-root'),
    path('admin/', admin.site.urls),
    path('api/users/', include('users.urls')),
    path('api/services/', include('services.urls')),
    path('api/bookings/', include('bookings.urls')),
    path('api/payments/', include('payments.urls')),
    path('api/carpenter/', include('carpenter.urls')),
    path('api/admin/', include('admin_portal.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)


