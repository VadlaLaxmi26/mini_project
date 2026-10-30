import os
import json
import random
import string
from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from django.utils import timezone
from users.models import CarpenterProfile
from carpenter.models import Product
from admin_portal.models import AdminAuditLog
from django.core.mail import send_mail
from django.conf import settings

User = get_user_model()


def generate_secure_password():
    """Generates a secure, human-readable temporary password."""
    num = random.randint(1000, 9999)
    char = random.choice(string.ascii_uppercase)
    return f"Woodcraft#{num}{char}"


class Command(BaseCommand):
    help = 'Import bulk dataset of carpenters, users, and 50+ real furniture products from JSON and generate login credentials.'

    def add_arguments(self, parser):
        parser.add_argument(
            '--file',
            type=str,
            default='data/bulk_master_dataset.json',
            help='Path to JSON file containing users, carpenters, and products.'
        )

    def handle(self, *args, **options):
        file_path = options['file']
        if not os.path.isabs(file_path):
            base_dir = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
            file_path = os.path.join(base_dir, file_path)

        if not os.path.exists(file_path):
            self.stdout.write(self.style.ERROR(f"Dataset file not found at: {file_path}"))
            return

        with open(file_path, 'r', encoding='utf-8') as f:
            data = json.load(f)

        credentials_ledger = []
        total_users_created = 0
        total_products_created = 0

        self.stdout.write(self.style.SUCCESS(f"\n=================================================="))
        self.stdout.write(self.style.SUCCESS(f"IMPORTING BULK DATASET FROM: {file_path}"))
        self.stdout.write(self.style.SUCCESS(f"==================================================\n"))

        # 1. Import Customers
        customers_data = data.get('customers', [])
        for cust_info in customers_data:
            username = cust_info['username']
            email = cust_info['email']
            password = generate_secure_password()

            user, created = User.objects.get_or_create(
                username=username,
                defaults={
                    'email': email,
                    'first_name': cust_info.get('first_name', ''),
                    'last_name': cust_info.get('last_name', ''),
                    'phone': cust_info.get('phone', ''),
                    'address': cust_info.get('address', ''),
                    'role': 'customer',
                    'is_verified': True
                }
            )

            # Update password
            user.set_password(password)
            user.role = 'customer'
            user.is_verified = True
            user.save()

            credentials_ledger.append({
                'account_type': 'Customer',
                'name': user.get_full_name() or user.username,
                'username': user.username,
                'email': user.email,
                'phone': user.phone,
                'initial_password': password,
                'login_url': 'http://localhost:3000/login'
            })
            total_users_created += 1

        # 2. Import Carpenters & Products
        carpenters_data = data.get('carpenters', [])
        for carp_info in carpenters_data:
            username = carp_info['username']
            email = carp_info['email']
            password = generate_secure_password()

            user, created = User.objects.get_or_create(
                username=username,
                defaults={
                    'email': email,
                    'first_name': carp_info.get('first_name', ''),
                    'last_name': carp_info.get('last_name', ''),
                    'phone': carp_info.get('phone', ''),
                    'address': carp_info.get('shop_address', ''),
                    'role': 'carpenter',
                    'is_verified': True
                }
            )

            user.set_password(password)
            user.role = 'carpenter'
            user.is_verified = True
            user.save()

            # Create or update CarpenterProfile
            profile, _ = CarpenterProfile.objects.update_or_create(
                user=user,
                defaults={
                    'shop_name': carp_info.get('shop_name', f"{user.first_name}'s Workshop"),
                    'craft_specialty': carp_info.get('craft_specialty', 'Solid Woodcraft'),
                    'experience_years': carp_info.get('experience_years', 10),
                    'bio': carp_info.get('bio', ''),
                    'shop_address': carp_info.get('shop_address', ''),
                    'city': carp_info.get('city', 'Hyderabad'),
                    'state': carp_info.get('state', 'Telangana'),
                    'pincode': carp_info.get('pincode', '500081'),
                    'google_map_location': carp_info.get('google_map_location', ''),
                    'hourly_rate': carp_info.get('hourly_rate', 750),
                    'rating': carp_info.get('rating', 4.9),
                    'total_reviews': carp_info.get('total_reviews', 120),
                    'verification_status': 'approved',
                    'reviewed_at': timezone.now()
                }
            )

            credentials_ledger.append({
                'account_type': 'Master Artisan / Carpenter',
                'name': user.get_full_name() or user.username,
                'workshop_name': profile.shop_name,
                'username': user.username,
                'email': user.email,
                'phone': user.phone,
                'craft_specialty': profile.craft_specialty,
                'initial_password': password,
                'login_url': 'http://localhost:3000/login-carpenter'
            })
            total_users_created += 1

            # 3. Seed Products for this Carpenter
            products_list = carp_info.get('products', [])
            for prod_data in products_list:
                product, _ = Product.objects.update_or_create(
                    carpenter=user,
                    name=prod_data['name'],
                    defaults={
                        'description': prod_data.get('description', ''),
                        'category': prod_data.get('category', 'furniture'),
                        'material': prod_data.get('material', 'Solid Burma Teak'),
                        'price': prod_data.get('price', 45000),
                        'stock': prod_data.get('stock', 5),
                        'dimensions': prod_data.get('dimensions', '200cm x 100cm'),
                        'weight_kg': prod_data.get('weight_kg', 45),
                        'delivery_days': prod_data.get('delivery_days', 10),
                        'is_customizable': prod_data.get('is_customizable', True),
                        'tags': prod_data.get('tags', []),
                        'status': 'active'
                    }
                )
                total_products_created += 1

        # Write output credentials ledger JSON
        output_dir = os.path.join(os.path.dirname(file_path))
        output_file = os.path.join(output_dir, 'generated_credentials_log.json')
        with open(output_file, 'w', encoding='utf-8') as f:
            json.dump(credentials_ledger, f, indent=2)

        # Audit Log
        AdminAuditLog.objects.create(
            admin_username='system',
            admin_role='super_admin',
            action='BULK_DATASET_IMPORTED',
            module='catalog',
            target_entity='Users & Products',
            target_id=f"{total_users_created} Users / {total_products_created} Products",
            reason='Automated bulk import from JSON with generated credentials ledger'
        )

        self.stdout.write(self.style.SUCCESS(f"[SUCCESS] Provisioned {total_users_created} accounts and {total_products_created} handcrafted products!"))
        self.stdout.write(self.style.SUCCESS(f"[LEDGER] Credentials ledger saved to: {output_file}\n"))

        self.stdout.write("=========================================================================================")
        self.stdout.write("PROVISIONED USER CREDENTIALS TABLE")
        self.stdout.write("=========================================================================================")
        for entry in credentials_ledger:
            self.stdout.write(f"[{entry['account_type'].upper()}] {entry['name']} | User: {entry['username']} | Email: {entry['email']} | PWD: {entry['initial_password']} | URL: {entry['login_url']}")
        self.stdout.write("=========================================================================================\n")
