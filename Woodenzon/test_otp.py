#!/usr/bin/env python3
"""
OTP System Test Script
This script tests the OTP sending and verification functionality
"""

import requests
import json
import time
import sys

# Configuration
BASE_URL = 'http://localhost:8000'
API_URL = f'{BASE_URL}/api/users'

class Colors:
    GREEN = '\033[92m'
    RED = '\033[91m'
    YELLOW = '\033[93m'
    BLUE = '\033[94m'
    END = '\033[0m'

def test_send_otp(email, purpose='registration'):
    """Test sending OTP to email"""
    print(f"\n{Colors.BLUE}Testing: Send OTP{Colors.END}")
    print(f"Email: {email}")
    print(f"Purpose: {purpose}")
    
    url = f"{API_URL}/send-otp/"
    payload = {
        "email": email,
        "purpose": purpose
    }
    
    try:
        response = requests.post(url, json=payload)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {json.dumps(response.json(), indent=2)}")
        
        if response.status_code == 200 and response.json().get('success'):
            print(f"{Colors.GREEN}✓ OTP sent successfully!{Colors.END}")
            return True
        else:
            print(f"{Colors.RED}✗ Failed to send OTP{Colors.END}")
            return False
    except Exception as e:
        print(f"{Colors.RED}✗ Error: {str(e)}{Colors.END}")
        return False

def test_verify_otp(email, otp_code, purpose='registration'):
    """Test verifying OTP"""
    print(f"\n{Colors.BLUE}Testing: Verify OTP{Colors.END}")
    print(f"Email: {email}")
    print(f"OTP Code: {otp_code}")
    print(f"Purpose: {purpose}")
    
    url = f"{API_URL}/verify-otp/"
    payload = {
        "email": email,
        "otp_code": otp_code,
        "purpose": purpose
    }
    
    try:
        response = requests.post(url, json=payload)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {json.dumps(response.json(), indent=2)}")
        
        if response.status_code == 200 and response.json().get('success'):
            print(f"{Colors.GREEN}✓ OTP verified successfully!{Colors.END}")
            return True
        else:
            print(f"{Colors.RED}✗ Failed to verify OTP{Colors.END}")
            return False
    except Exception as e:
        print(f"{Colors.RED}✗ Error: {str(e)}{Colors.END}")
        return False

def check_server():
    """Check if Django server is running"""
    print(f"\n{Colors.BLUE}Checking Django server...{Colors.END}")
    try:
        response = requests.get(f"{BASE_URL}/api/users/", timeout=5)
        print(f"{Colors.GREEN}✓ Server is running{Colors.END}")
        return True
    except Exception as e:
        print(f"{Colors.RED}✗ Server is not running{Colors.END}")
        print(f"Error: {str(e)}")
        print(f"\n{Colors.YELLOW}To start the server, run:{Colors.END}")
        print("cd backend && python manage.py runserver")
        return False

def main():
    """Main test function"""
    print(f"\n{Colors.BLUE}{'='*50}")
    print("OTP System Test Script")
    print(f"{'='*50}{Colors.END}")
    
    # Check if server is running
    if not check_server():
        sys.exit(1)
    
    # Get test email
    test_email = input(f"\n{Colors.YELLOW}Enter test email address: {Colors.END}")
    if not test_email or '@' not in test_email:
        print(f"{Colors.RED}✗ Invalid email address{Colors.END}")
        sys.exit(1)
    
    # Send OTP
    if not test_send_otp(test_email, 'registration'):
        sys.exit(1)
    
    # Ask user to check email
    # assuming same expiry used by backend (update manually if you change settings)
    expiry_mins = 15
    print(f"\n{Colors.YELLOW}Check your email ({test_email}) for the OTP code in the next {expiry_mins} minutes.{Colors.END}")
    otp_code = input(f"{Colors.YELLOW}Enter the 6-digit OTP code: {Colors.END}")
    
    if not otp_code or len(otp_code) != 6 or not otp_code.isdigit():
        print(f"{Colors.RED}✗ Invalid OTP code (must be 6 digits){Colors.END}")
        sys.exit(1)
    
    # Verify OTP
    if not test_verify_otp(test_email, otp_code, 'registration'):
        sys.exit(1)
    
    print(f"\n{Colors.GREEN}{'='*50}")
    print("All tests passed! OTP system is working correctly.")
    print(f"{'='*50}{Colors.END}\n")

if __name__ == '__main__':
    main()
