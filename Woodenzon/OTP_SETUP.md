# OTP Email Verification Setup

## Overview
The OTP (One-Time Password) system has been successfully integrated into the Woodly backend. This allows users to verify their email addresses for registration, password reset, and email verification.

## Configuration

### Email Settings (Already Configured)
The following credentials have been configured in `backend/woodly/settings.py`:

```python
EMAIL_BACKEND = 'django.core.mail.backends.smtp.EmailBackend'
EMAIL_HOST = 'smtp.gmail.com'
EMAIL_PORT = 587
EMAIL_USE_TLS = True
EMAIL_HOST_USER = 'laxmivadla047@gmail.com'
EMAIL_HOST_PASSWORD = 'wbwvrbdllttegcpi'
DEFAULT_FROM_EMAIL = 'laxmivadla047@gmail.com'

# OTP Settings
OTP_EXPIRY_MINUTES = 15  # OTP expires in 15 minutes
```

## API Endpoints

### 1. Send OTP
**Endpoint:** `POST /api/users/send-otp/`

**Request Body:**
```json
{
    "email": "user@example.com",
    "purpose": "registration"  // or "password_reset", "email_verification"
}
```

**Response (Success):**
```json
{
    "success": true,
    "message": "OTP has been sent to user@example.com",
    "expires_in_minutes": 5
}
```

**Response (Error):**
```json
{
    "success": false,
    "error": "Failed to send OTP. Please try again."
}
```

### 2. Verify OTP
**Endpoint:** `POST /api/users/verify-otp/`

**Request Body:**
```json
{
    "email": "user@example.com",
    "otp_code": "123456",
    "purpose": "registration"  // or "password_reset", "email_verification"
}
```

**Response (Success):**
```json
{
    "success": true,
    "message": "OTP verified successfully"
}
```

**Response (Error):**
```json
{
    "success": false,
    "error": "Invalid OTP code"  // or "OTP has expired", "No OTP found"
}
```

## Database Models

### OTP Model
The OTP model stores temporary OTP codes for email verification:

```python
class OTP(models.Model):
    email = models.EmailField()
    otp_code = models.CharField(max_length=6)
    purpose = models.CharField(max_length=20, choices=[
        ('registration', 'Registration'),
        ('password_reset', 'Password Reset'),
        ('email_verification', 'Email Verification'),
    ])
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField()
    is_verified = models.BooleanField(default=False)
```

## Features

### ✅ Implemented
- **6-digit OTP Code Generation**: Random, secure OTP codes
- **Email Sending**: HTML-formatted email template with OTP
- **Expiry Management**: OTPs expire after 15 minutes (configurable)
- **Single-use OTPs**: Each OTP can only be verified once
- **Purpose-based OTPs**: Different OTP types for registration, password reset, and email verification
- **Admin Panel Integration**: View and manage OTPs through Django admin
- **Automatic Cleanup**: Old OTPs are automatically deleted when new ones are requested

### 📧 Email Template Features
- Professional, responsive HTML design
- Clear OTP display with large, easy-to-read font
- Expiry countdown (15 minutes)
- Security notice

## Frontend Integration Example

```javascript
// Send OTP
const sendOTP = async (email, purpose = 'registration') => {
    const response = await fetch('/api/users/send-otp/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            email: email,
            purpose: purpose
        })
    });
    return await response.json();
};

// Verify OTP
const verifyOTP = async (email, otpCode, purpose = 'registration') => {
    const response = await fetch('/api/users/verify-otp/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            email: email,
            otp_code: otpCode,
            purpose: purpose
        })
    });
    return await response.json();
};
```

## Testing the OTP System

### Using cURL

**Send OTP:**
```bash
curl -X POST http://localhost:8000/api/users/send-otp/ \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","purpose":"registration"}'
```

**Verify OTP:**
```bash
curl -X POST http://localhost:8000/api/users/verify-otp/ \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","otp_code":"123456","purpose":"registration"}'
```

### Using Postman

1. Create a new POST request to `http://localhost:8000/api/users/send-otp/`
2. Set Content-Type to `application/json`
3. Add body:
   ```json
   {
       "email": "your-test-email@gmail.com",
       "purpose": "registration"
   }
   ```
4. Send the request and check your email for the OTP
5. Create another POST request to `http://localhost:8000/api/users/verify-otp/`
6. Add the received OTP code in the body

## Important Notes

⚠️ **Gmail Configuration**
- Make sure to use an App Password if you have 2FA enabled on your Gmail account
- The current setup uses the provided credentials, which should work if the app password is correctly set

### For Production
1. Move email credentials to environment variables (`.env` file)
2. Use a more robust email service like SendGrid or AWS SES
3. Increase token expiry if needed
4. Enable HTTPS for all API endpoints
5. Add rate limiting to prevent brute force attacks

## Environment Variables Setup (Optional)

To make the setup more secure, add this to your `.env` file:

```
EMAIL_HOST_USER=your-email@gmail.com
EMAIL_HOST_PASSWORD=your-app-password
OTP_EXPIRY_MINUTES=5
```

Then update `settings.py`:
```python
import os
from dotenv import load_dotenv

load_dotenv()

EMAIL_HOST_USER = os.getenv('EMAIL_HOST_USER')
EMAIL_HOST_PASSWORD = os.getenv('EMAIL_HOST_PASSWORD')
OTP_EXPIRY_MINUTES = int(os.getenv('OTP_EXPIRY_MINUTES', 5))
```

## Troubleshooting

### OTP not being received?
1. Check spam folder in your email
2. Verify EMAIL_HOST_USER and EMAIL_HOST_PASSWORD in settings
3. Ensure Django settings EMAIL_BACKEND is set to 'smtp.EmailBackend'
4. Check server logs for any errors

### "SMTPAuthenticationError"?
- This usually means the email credentials are incorrect
- For Gmail, you need to use an App Password (not your main password)
- Enable "Less secure app access" OR use an App Password

### OTP already verified?
- Each OTP can only be verified once
- If you need to retry, request a new OTP

## Files Modified/Created

### Created:
- OTP model in `backend/users/models.py`
- OTP serializers in `backend/users/serializers.py`
- OTP views (`SendOTPView`, `VerifyOTPView`) in `backend/users/views.py`
- OTP migration in `backend/users/migrations/0002_otp.py`
- OTP admin in `backend/users/admin.py`

### Updated:
- `backend/woodly/settings.py` - Added email configuration
- `backend/users/urls.py` - Added OTP endpoints
- `backend/requirements.txt` - All dependencies already present

## Next Steps

1. ✅ Implement OTP verification in frontend
2. ✅ Add OTP check during registration/password reset
3. ✅ Customize email template based on your branding
4. ✅ Add rate limiting for OTP requests
5. ✅ Monitor OTP usage in admin panel
