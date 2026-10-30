#!/usr/bin/env python
"""
Debug OTP Database
"""
import os
import sys
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'woodly.settings')
django.setup()

from users.models import OTP
from django.utils import timezone

print("\n" + "="*70)
print("OTP DATABASE INSPECTION")
print("="*70)

# Get all OTPs in database
all_otps = OTP.objects.all().order_by('-created_at')[:10]

print(f"\nTotal OTPs in database: {OTP.objects.count()}")
print("\nLast 10 OTPs:")
print("-"*70)

for otp in all_otps:
    print(f"\nEmail: {otp.email}")
    print(f"OTP Code: {otp.otp_code}")
    print(f"Purpose: {otp.purpose}")
    print(f"Created: {otp.created_at}")
    print(f"Expires: {otp.expires_at}")
    print(f"Verified: {otp.is_verified}")
    print(f"Expired: {otp.is_expired()}")
    print(f"Now: {timezone.now()}")
    print("-"*70)

if not all_otps:
    print("\n⚠️  NO OTPs FOUND IN DATABASE!")
    print("This means OTPs are not being saved to the database.")

print("\n" + "="*70)
