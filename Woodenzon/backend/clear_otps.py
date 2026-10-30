#!/usr/bin/env python
"""
Clear all OTPs from database and fix the issue
"""
import os
import sys
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'woodly.settings')
django.setup()

from users.models import OTP

print("\n" + "="*70)
print("CLEARING OLD OTPs FROM DATABASE")
print("="*70)

# Delete all OTPs
count, _ = OTP.objects.all().delete()
print(f"\nDeleted {count} old OTP records")

# Verify deletion
remaining = OTP.objects.count()
print(f"OTPs remaining in database: {remaining}")

print("\n✅ Database is now clean. You can start fresh!")
print("="*70 + "\n")
