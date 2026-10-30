#!/usr/bin/env python
"""
Test OTP Email Sending for Wudura
"""
import os
import sys
import django
import random
import string

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'woodly.settings')
django.setup()

from django.core.mail import send_mail
from django.conf import settings
from users.models import OTP
from django.utils import timezone
from datetime import timedelta

print("\n" + "="*70)
print("WUDURA OTP EMAIL CONFIGURATION & VERIFICATION")
print("="*70)

# Check settings
print("\n[EMAIL CONFIGURATION]:")
print("-" * 70)
print(f"  EMAIL_BACKEND: {settings.EMAIL_BACKEND}")
print(f"  EMAIL_HOST: {settings.EMAIL_HOST}")
print(f"  EMAIL_PORT: {settings.EMAIL_PORT}")
print(f"  EMAIL_USE_TLS: {settings.EMAIL_USE_TLS}")
print(f"  EMAIL_HOST_USER: {settings.EMAIL_HOST_USER}")
print(f"  DEFAULT_FROM_EMAIL: {settings.DEFAULT_FROM_EMAIL}")
print(f"  OTP_EXPIRY_MINUTES: {getattr(settings, 'OTP_EXPIRY_MINUTES', 15)}")

# Test send email
print("\n" + "-"*70)
print("[TESTING EMAIL SEND]...")
print("-" * 70)

try:
    # Generate test OTP
    test_otp = ''.join(random.choices(string.digits, k=6))
    test_email = "laxmivadla047@gmail.com"
    expiry_mins = getattr(settings, 'OTP_EXPIRY_MINUTES', 15)
    
    # Create HTML message
    otp_message = f"""
    <html>
        <body style="font-family: Arial, sans-serif; background-color: #f4f4f4;">
            <div style="max-width: 400px; margin: 50px auto; background-color: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                <h2 style="color: #8B4513; text-align: center;">Wudura</h2>
                <h3 style="color: #555; text-align: center;">Email Verification Test</h3>
                <p style="color: #666; text-align: center; font-size: 14px;">Your test OTP code is:</p>
                <div style="background-color: #fdf8f4; border: 1.5px solid #fed7aa; padding: 15px; text-align: center; border-radius: 5px; margin: 20px 0;">
                    <p style="font-size: 32px; font-weight: bold; color: #8B4513; letter-spacing: 5px; margin: 0;">{test_otp}</p>
                </div>
                <p style="color: #666; text-align: center; font-size: 13px;">This OTP will expire in {expiry_mins} minutes.</p>
                <p style="color: #666; text-align: center; font-size: 13px;">This is a test email from Wudura System.</p>
                <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
                <p style="color: #999; text-align: center; font-size: 11px;">(c) Wudura - All rights reserved</p>
            </div>
        </body>
    </html>
    """
    
    # Send test email
    result = send_mail(
        'Wudura - Test OTP Email',
        f'Your Wudura test OTP is: {test_otp}',
        settings.DEFAULT_FROM_EMAIL,
        [test_email],
        html_message=otp_message,
        fail_silently=False,
    )
    
    if result > 0:
        print(f"\n[SUCCESS] EMAIL SENT SUCCESSFULLY!")
        print(f"   Test OTP Code: {test_otp}")
        print(f"   Recipient: {test_email}")
        print(f"   Status: Sent via Gmail SMTP")
    else:
        print(f"\n[FAILED] Email command returned 0")
        
except Exception as e:
    print(f"\n[ERROR SENDING EMAIL]:")
    print(f"   Exception: {type(e).__name__}")
    print(f"   Message: {str(e)}")
    sys.exit(1)

# Test OTP creation in database
print("\n" + "-"*70)
print("[TESTING OTP DATABASE]...")
print("-" * 70)

try:
    # Generate OTP for database
    db_otp_code = ''.join(random.choices(string.digits, k=6))
    test_email_db = "test@example.com"
    expiry_time = timezone.now() + timedelta(minutes=expiry_mins)
    
    # Delete old test OTPs if any
    OTP.objects.filter(email=test_email_db, purpose='registration').delete()
    
    # Create new OTP
    otp_obj = OTP.objects.create(
        email=test_email_db,
        otp_code=db_otp_code,
        purpose='registration',
        expires_at=expiry_time
    )
    
    print(f"\n[SUCCESS] OTP CREATED IN DATABASE:")
    print(f"   Email: {otp_obj.email}")
    print(f"   OTP Code: {otp_obj.otp_code}")
    print(f"   Purpose: {otp_obj.purpose}")
    print(f"   Created At: {otp_obj.created_at}")
    print(f"   Expires At: {otp_obj.expires_at}")
    print(f"   Is Verified: {otp_obj.is_verified}")
    print(f"   Is Expired: {otp_obj.is_expired()}")
    
    # Verify OTP
    retrieved_otp = OTP.objects.get(email=test_email_db, otp_code=db_otp_code)
    print(f"\n[SUCCESS] OTP RETRIEVED FROM DATABASE:")
    print(f"   Successfully fetched OTP: {retrieved_otp.otp_code}")
    
except Exception as e:
    print(f"\n[ERROR WITH DATABASE]:")
    print(f"   Exception: {type(e).__name__}")
    print(f"   Message: {str(e)}")

# Display API endpoints
print("\n" + "="*70)
print("[API ENDPOINTS AVAILABLE]")
print("="*70)

print("""
1. SEND OTP - POST /api/users/send-otp/
   Payload: {"email": "user@example.com", "purpose": "registration"}
   
2. VERIFY OTP - POST /api/users/verify-otp/
   Payload: {"email": "user@example.com", "otp_code": "123456", "purpose": "registration"}

3. CONTACT QUERY - POST /api/users/contact/
   Payload: {"name": "John", "email": "john@example.com", "subject": "Inquiry", "message": "Hello"}
""")

print("="*70)
print("[WUDURA OTP EMAIL SYSTEM VERIFICATION COMPLETE]")
print("="*70 + "\n")
