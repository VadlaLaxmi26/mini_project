"""
WSGI config for Woodly project.
"""

import os
from django.core.wsgi import get_wsgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'woodly.settings')
application = get_wsgi_application()

