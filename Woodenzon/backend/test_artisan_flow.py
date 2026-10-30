import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'woodly.settings')
django.setup()

from django.test import RequestFactory
from django.contrib.auth import get_user_model
from users.models import CarpenterProfile, OTP
from users.views import (
    SendOTPView,
    VerifyOTPView,
    RegisterView,
    ArtisanVerificationSubmitView,
    AdminArtisanVerificationListView,
    AdminArtisanVerificationActionView,
    ArtisanVerifyActionTokenView
)
from rest_framework.test import APIRequestFactory
from django.core.files.uploadedfile import SimpleUploadedFile
import json

User = get_user_model()
factory = APIRequestFactory()

def run_tests():
    print("==================================================")
    print("STARTING ARTISAN GUILD FLOW VERIFICATION")
    print("==================================================")

    test_email = "master.craftsman.test@wudura.com"
    test_username = "master_craftsman_test"

    # Cleanup any previous test data
    User.objects.filter(username=test_username).delete()
    User.objects.filter(email=test_email).delete()
    OTP.objects.filter(email=test_email).delete()

    # Step 1: Send OTP
    print("\n[Step 1] Sending Registration OTP...")
    send_otp_req = factory.post('/api/users/send-otp/', {'email': test_email, 'purpose': 'registration'}, format='json')
    send_otp_resp = SendOTPView.as_view()(send_otp_req)
    assert send_otp_resp.status_code == 200, f"Failed to send OTP: {send_otp_resp.data}"
    
    otp_record = OTP.objects.filter(email=test_email, purpose='registration').first()
    assert otp_record is not None, "OTP record was not saved"
    otp_code = otp_record.otp_code
    print(f"[OK] OTP dispatched successfully! Code: {otp_code}")

    # Step 2: Verify OTP
    print("\n[Step 2] Verifying OTP...")
    verify_otp_req = factory.post('/api/users/verify-otp/', {'email': test_email, 'otp_code': otp_code, 'purpose': 'registration'}, format='json')
    verify_otp_resp = VerifyOTPView.as_view()(verify_otp_req)
    assert verify_otp_resp.status_code == 200, f"Failed to verify OTP: {verify_otp_resp.data}"
    print("[OK] OTP verified successfully!")

    # Step 3: Register as Carpenter (NO password provided during signup)
    print("\n[Step 3] Registering Carpenter User Account (No password upfront)...")
    reg_payload = {
        'username': test_username,
        'email': test_email,
        'first_name': 'David',
        'last_name': 'Sharma',
        'phone': '+919876543210',
        'role': 'carpenter',
        'shop_name': 'Royal Teak & Rosewood Crafts',
        'craft_specialty': 'Solid Teak & Rosewood Furniture',
        'experience_years': 0
    }
    reg_req = factory.post('/api/users/register/', reg_payload, format='json')
    reg_resp = RegisterView.as_view()(reg_req)
    assert reg_resp.status_code == 201, f"Registration failed: {reg_resp.data}"
    
    user = User.objects.get(username=test_username)
    profile = CarpenterProfile.objects.get(user=user)
    assert profile.shop_name == 'Royal Teak & Rosewood Crafts'
    assert profile.verification_status == 'pending'
    assert user.is_verified == False
    print(f"[OK] Artisan user #{user.id} registered without upfront password! Status: {profile.verification_status}, is_verified: {user.is_verified}")

    # Step 4: Submit Verification Documents and Workshop Location
    print("\n[Step 4] Submitting Workshop Location and Proof Documents...")
    fake_shop_photo = SimpleUploadedFile("shop_front.jpg", b"fake_photo_bytes", content_type="image/jpeg")
    fake_aadhar = SimpleUploadedFile("aadhar_card.pdf", b"fake_aadhar_bytes", content_type="application/pdf")
    fake_pan = SimpleUploadedFile("pan_card.jpg", b"fake_pan_bytes", content_type="image/jpeg")

    doc_data = {
        'user_id': user.id,
        'username': user.username,
        'email': user.email,
        'shop_name': 'Royal Teak & Rosewood Crafts',
        'craft_specialty': 'Solid Teak & Rosewood Furniture',
        'experience_years': 0,
        'shop_address': 'Plot 42, Woodly Artisan Complex, Industrial Area',
        'city': 'Hyderabad',
        'state': 'Telangana',
        'pincode': '500081',
        'google_map_location': 'https://maps.google.com/?q=17.4435,78.3772',
        'shop_photo': fake_shop_photo,
        'aadhar_card': fake_aadhar,
        'pan_card': fake_pan
    }
    submit_req = factory.post('/api/users/artisan-verification/submit/', doc_data, format='multipart')
    submit_resp = ArtisanVerificationSubmitView.as_view()(submit_req)
    assert submit_resp.status_code == 200, f"Document submit failed: {submit_resp.data}"

    profile.refresh_from_db()
    assert profile.shop_address == 'Plot 42, Woodly Artisan Complex, Industrial Area'
    assert profile.city == 'Hyderabad'
    assert profile.pincode == '500081'
    assert bool(profile.admin_approval_token), "Admin approval token should be generated"
    print(f"[OK] Workshop location and documents uploaded! Admin token: {profile.admin_approval_token}")

    # Step 5: Admin Dashboard List
    print("\n[Step 5] Checking Admin Dashboard Queue...")
    admin_list_req = factory.get('/api/users/admin/artisan-verifications/')
    admin_list_resp = AdminArtisanVerificationListView.as_view()(admin_list_req)
    assert admin_list_resp.status_code == 200
    results = admin_list_resp.data.get('results', [])
    found = any(r['username'] == test_username for r in results)
    assert found, "New artisan not found in admin queue"
    print(f"[OK] Admin Queue contains {len(results)} artisan applications (Found {test_username})")

    # Step 6: Test 1-Click Approval via Email Token Link
    print("\n[Step 6] Testing 1-Click Token Approval...")
    token_url = f"/api/users/artisan-verify-action/?token={profile.admin_approval_token}&action=approve"
    token_req = factory.get(token_url)
    token_resp = ArtisanVerifyActionTokenView.as_view()(token_req)
    assert token_resp.status_code == 200, f"Token action failed: {token_resp.content}"

    profile.refresh_from_db()
    user.refresh_from_db()
    assert profile.verification_status == 'approved', f"Expected approved, got {profile.verification_status}"
    assert user.is_verified == True, "User should now be verified after admin approval"
    print(f"[OK] 1-Click approval succeeded! Status: {profile.verification_status}, user.is_verified: {user.is_verified}")

    # Cleanup test data
    User.objects.filter(username=test_username).delete()
    print("\n==================================================")
    print("=== ALL ARTISAN VERIFICATION TESTS PASSED SUCCESSFULLY! ===")
    print("==================================================")

if __name__ == '__main__':
    run_tests()
