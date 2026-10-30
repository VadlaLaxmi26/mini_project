from django.urls import reverse
from rest_framework.test import APITestCase
from users.models import User, OTP
from django.utils import timezone
from datetime import timedelta


class RegistrationTests(APITestCase):
    def test_successful_registration(self):
        # Create a verified OTP record for the registration email
        OTP.objects.create(
            email='newuser@example.com',
            otp_code='123456',
            purpose='registration',
            is_verified=True,
            expires_at=timezone.now() + timedelta(minutes=5)
        )
        
        url = reverse('register')
        data = {
            'username': 'newuser',
            'email': 'newuser@example.com',
            'password': 'Password123',
            'password_confirm': 'Password123',
            'first_name': 'New',
            'last_name': 'User',
            'role': 'customer',
        }
        resp = self.client.post(url, data, format='json')
        self.assertEqual(resp.status_code, 201)
        self.assertTrue(resp.data.get('success'))
        
        # Verify the user is created and is_verified is True
        user = User.objects.get(username='newuser')
        self.assertTrue(user.is_verified)

    def test_duplicate_username(self):
        # Create a verified OTP record for the registration email
        OTP.objects.create(
            email='another@example.com',
            otp_code='123456',
            purpose='registration',
            is_verified=True,
            expires_at=timezone.now() + timedelta(minutes=5)
        )
        
        # create existing user
        User.objects.create_user(username='dupuser', email='dup@example.com', password='pass1234')
        url = reverse('register')
        data = {
            'username': 'dupuser',
            'email': 'another@example.com',
            'password': 'Password123',
            'password_confirm': 'Password123',
        }
        resp = self.client.post(url, data, format='json')
        self.assertEqual(resp.status_code, 400)
        self.assertFalse(resp.data.get('success'))
        self.assertIn('username', resp.data.get('error', {}))

    def test_duplicate_email(self):
        # Create a verified OTP record for the registration email
        OTP.objects.create(
            email='taken@example.com',
            otp_code='123456',
            purpose='registration',
            is_verified=True,
            expires_at=timezone.now() + timedelta(minutes=5)
        )
        
        User.objects.create_user(username='uniqueuser', email='taken@example.com', password='pass1234')
        url = reverse('register')
        data = {
            'username': 'different',
            'email': 'taken@example.com',
            'password': 'Password123',
            'password_confirm': 'Password123',
        }
        resp = self.client.post(url, data, format='json')
        self.assertEqual(resp.status_code, 400)
        self.assertFalse(resp.data.get('success'))
        self.assertIn('email', resp.data.get('error', {}))

