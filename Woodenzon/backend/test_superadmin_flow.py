"""
Woodenzon Super Admin & Marketplace Control End-to-End Test Suite.
"""
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'woodly.settings')
django.setup()

from django.test import Client
from django.contrib.auth import get_user_model
from admin_portal.models import AdminStaff, AdminAuditLog, PlatformConfig, SupportTicket

User = get_user_model()

def run_tests():
    print("=" * 60)
    print("STARTING WOODENZON SUPER ADMIN & MULTI-PORTAL VALIDATION")
    print("=" * 60)

    client = Client()

    # Stage 1: Authenticate Super Admin via Dedicated Admin Login Endpoint
    print("\n[Stage 1] Testing Admin Login Endpoint (/api/admin/auth/login/)...")
    res = client.post(
        '/api/admin/auth/login/',
        data={'username': 'woodenzon_admin', 'password': 'MasterCraft@2026'},
        content_type='application/json'
    )
    assert res.status_code == 200, f"Expected 200, got {res.status_code}: {res.content}"
    data = res.json()
    token = data.get('access')
    assert token, "No JWT token returned"
    assert data['user']['role'] == 'admin', "User role is not admin"
    print(f"[OK] Super Admin Authenticated! Role: {data['user']['admin_role']}")

    auth_header = {'HTTP_AUTHORIZATION': f"Bearer {token}"}

    # Stage 2: Master Overview & Real-Time KPIs
    print("\n[Stage 2] Testing Master Overview Endpoint (/api/admin/overview/)...")
    res = client.get('/api/admin/overview/', **auth_header)
    assert res.status_code == 200
    overview = res.json()
    kpis = overview['kpis']
    print(f"[OK] KPI Stats Loaded -> Customers: {kpis['total_customers']}, Artisans: {kpis['total_carpenters']}, Products: {kpis['total_products']}, Orders: {kpis['total_orders']}")

    # Stage 3: Customer 360° Management
    print("\n[Stage 3] Testing Customer Management (/api/admin/customers/)...")
    res = client.get('/api/admin/customers/', **auth_header)
    assert res.status_code == 200
    customers = res.json()
    print(f"[OK] Loaded {len(customers)} customers from backend database")

    # Stage 4: Artisan Directory & KYC
    print("\n[Stage 4] Testing Artisan Directory (/api/admin/artisans/)...")
    res = client.get('/api/admin/artisans/', **auth_header)
    assert res.status_code == 200
    artisans = res.json()
    print(f"[OK] Loaded {len(artisans)} artisan workshop profiles")

    # Stage 5: Product Catalog & Moderation
    print("\n[Stage 5] Testing Product Catalog (/api/admin/products/)...")
    res = client.get('/api/admin/products/', **auth_header)
    assert res.status_code == 200
    products = res.json()
    print(f"[OK] Loaded {len(products)} catalog products")

    # Stage 6: Orders & Fulfillment Control
    print("\n[Stage 6] Testing Order Fulfillment Center (/api/admin/orders/)...")
    res = client.get('/api/admin/orders/', **auth_header)
    assert res.status_code == 200
    orders = res.json()
    print(f"[OK] Loaded {len(orders)} order records")

    # Stage 7: Financials & Payouts
    print("\n[Stage 7] Testing Payouts Queue (/api/admin/payouts/)...")
    res = client.get('/api/admin/payouts/', **auth_header)
    assert res.status_code == 200
    payouts = res.json()
    print(f"[OK] Loaded {len(payouts)} payout records")

    # Stage 8: Security & Audit Logs
    print("\n[Stage 8] Testing Security Audit Logs (/api/admin/security/audit-logs/)...")
    res = client.get('/api/admin/security/audit-logs/', **auth_header)
    assert res.status_code == 200
    logs = res.json()
    print(f"[OK] Verified {len(logs)} immutable audit log entries")

    # Stage 9: System Health & Diagnostics
    print("\n[Stage 9] Testing System Health & Diagnostics (/api/admin/system/health/)...")
    res = client.get('/api/admin/system/health/', **auth_header)
    assert res.status_code == 200
    health = res.json()
    print(f"[OK] System Health: {health['status']} | DB Latency: {health['database']['latency_ms']}ms")

    print("\n" + "=" * 60)
    print("=== ALL 9 SUPER ADMIN BACKEND & API TESTS PASSED SUCCESSFULLY! ===")
    print("=" * 60)

if __name__ == '__main__':
    run_tests()
