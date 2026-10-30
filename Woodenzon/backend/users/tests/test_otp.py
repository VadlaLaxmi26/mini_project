from django.urls import reverse
from rest_framework.test import APITestCase
from django.utils import timezone
from datetime import timedelta
from users.models import OTP


class OTPTests(APITestCase):
    def test_send_and_verify_correct_otp(self):
        url = reverse('send-otp')
        email = 'tester@example.com'
        data = {'email': email, 'purpose': 'registration'}

        # send otp request
        response = self.client.post(url, data, format='json')
        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.data.get('success'))
        expires = response.data.get('expires_in_minutes')
        self.assertEqual(expires, 15)

        # fetch OTP from database
        otp_obj = OTP.objects.filter(email=email, purpose='registration').first()
        self.assertIsNotNone(otp_obj)
        self.assertFalse(otp_obj.is_verified)

        # verify using correct code
        verify_url = reverse('verify-otp')
        verify_resp = self.client.post(verify_url, {'email': email, 'otp_code': otp_obj.otp_code, 'purpose': 'registration'}, format='json')
        self.assertEqual(verify_resp.status_code, 200)
        self.assertTrue(verify_resp.data.get('success'))
        # reload object
        otp_obj.refresh_from_db()
        self.assertTrue(otp_obj.is_verified)

        # attempt to verify again with same code should still succeed (idempotent)
        second_resp = self.client.post(verify_url, {'email': email, 'otp_code': otp_obj.otp_code, 'purpose': 'registration'}, format='json')
        self.assertEqual(second_resp.status_code, 200)
        self.assertTrue(second_resp.data.get('success'))
        # message should indicate already verified or success
        self.assertIn('already verified', second_resp.data.get('message', '').lower())

    def test_verify_wrong_code(self):
        email = 'wrong@example.com'
        otp = OTP.objects.create(
            email=email,
            otp_code='123456',
            purpose='registration',
            expires_at=timezone.now() + timedelta(minutes=15)
        )
        url = reverse('verify-otp')
        resp = self.client.post(url, {'email': email, 'otp_code': '000000', 'purpose': 'registration'}, format='json')
        self.assertEqual(resp.status_code, 400)
        self.assertFalse(resp.data.get('success'))
        self.assertIn('Invalid OTP code', resp.data.get('error', ''))

    def test_verify_expired(self):
        email = 'expired@example.com'
        otp = OTP.objects.create(
            email=email,
            otp_code='999999',
            purpose='registration',
            expires_at=timezone.now() - timedelta(minutes=1)  # already expired
        )
        url = reverse('verify-otp')
        resp = self.client.post(url, {'email': email, 'otp_code': otp.otp_code, 'purpose': 'registration'}, format='json')
        self.assertEqual(resp.status_code, 400)
        self.assertFalse(resp.data.get('success'))
        self.assertIn('expired', resp.data.get('error', '').lower())
