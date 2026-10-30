import os
from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from admin_portal.models import AdminStaff, AdminRole, AdminAuditLog

User = get_user_model()


class Command(BaseCommand):
    help = 'Provision the initial Super Admin account for Woodenzon Administrator Command Center.'

    def handle(self, *args, **options):
        admin_username = os.environ.get('WOODENZON_ADMIN_USERNAME', 'woodenzon_admin')
        admin_email = os.environ.get('WOODENZON_ADMIN_EMAIL', 'admin@woodenzon.in')
        admin_password = os.environ.get('WOODENZON_ADMIN_PASSWORD', 'MasterCraft@2026')

        user, created = User.objects.get_or_create(
            username=admin_username,
            defaults={
                'email': admin_email,
                'first_name': 'Woodenzon',
                'last_name': 'SuperAdmin',
                'role': 'admin',
                'is_staff': True,
                'is_superuser': True,
                'is_verified': True
            }
        )

        user.set_password(admin_password)
        user.role = 'admin'
        user.is_staff = True
        user.is_superuser = True
        user.is_verified = True
        user.save()

        staff_profile, _ = AdminStaff.objects.get_or_create(
            user=user,
            defaults={
                'admin_role': AdminRole.SUPER_ADMIN,
                'department': 'Executive & Platform Security',
                'is_active_staff': True,
                'force_password_change': False
            }
        )
        staff_profile.admin_role = AdminRole.SUPER_ADMIN
        staff_profile.is_active_staff = True
        staff_profile.save()

        AdminAuditLog.objects.create(
            admin=user,
            admin_username=user.username,
            admin_role='super_admin',
            action='SUPER_ADMIN_PROVISIONED',
            module='system',
            target_entity='User',
            target_id=str(user.id),
            reason='Initial automated provisioning of Super Admin credentials'
        )

        self.stdout.write(self.style.SUCCESS(f"Successfully configured Super Admin '{admin_username}' ({admin_email})."))
