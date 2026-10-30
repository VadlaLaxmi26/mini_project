from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import User, CarpenterProfile, Subscription, OTP, AddressBook, SavedCard, LoyaltyProfile, FurnitureInventory, DesignBoard, Helper, ArtisanConsultation

User = get_user_model()



class UserSerializer(serializers.ModelSerializer):
    """
    Serializer for User model.
    """
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 
                  'role', 'phone', 'address', 'profile_image', 'is_verified',
                  'loyalty_points', 'referral_code', 'created_at', 'updated_at']
        read_only_fields = ['id', 'is_verified', 'loyalty_points', 'referral_code', 'created_at', 'updated_at']


class UserRegistrationSerializer(serializers.ModelSerializer):
    """
    Serializer for user registration.
    """
    password = serializers.CharField(write_only=True, min_length=8)
    password_confirm = serializers.CharField(write_only=True)
    referral_code_applied = serializers.CharField(write_only=True, required=False, allow_blank=True)
    
    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'password_confirm', 
                  'first_name', 'last_name', 'role', 'phone', 'referral_code_applied']
    
    def validate(self, data):
        if data['password'] != data['password_confirm']:
            raise serializers.ValidationError("Passwords do not match")
        return data
    
    def create(self, validated_data):
        validated_data.pop('password_confirm')
        ref_code = validated_data.pop('referral_code_applied', None)
        
        user = User.objects.create_user(**validated_data)
        
        # Assign a random unique referral code to the new user
        import uuid
        user.referral_code = f"WD-{user.username.upper()}-{uuid.uuid4().hex[:4].upper()}"
        
        if ref_code:
            try:
                referrer = User.objects.get(referral_code=ref_code)
                user.referred_by = referrer
                # Reward referrer
                referrer.loyalty_points += 300
                referrer.save()
                # Reward new user
                user.loyalty_points += 150
            except User.DoesNotExist:
                pass
                
        user.save()
        return user


class CarpenterProfileSerializer(serializers.ModelSerializer):
    """
    Serializer for CarpenterProfile model with verification documents.
    """
    username = serializers.CharField(source='user.username', read_only=True)
    email = serializers.CharField(source='user.email', read_only=True)
    phone = serializers.CharField(source='user.phone', read_only=True)
    user_is_verified = serializers.BooleanField(source='user.is_verified', read_only=True)
    full_name = serializers.SerializerMethodField()
    shop_photo_url = serializers.SerializerMethodField()
    aadhar_card_url = serializers.SerializerMethodField()
    pan_card_url = serializers.SerializerMethodField()
    experience_certificate_url = serializers.SerializerMethodField()
    other_document_url = serializers.SerializerMethodField()
    
    class Meta:
        model = CarpenterProfile
        fields = [
            'id', 'user', 'username', 'email', 'phone', 'full_name', 'user_is_verified',
            'shop_name', 'craft_specialty', 'bio', 'skills', 'experience_years', 'hourly_rate',
            'service_area', 'shop_address', 'city', 'state', 'pincode', 'google_map_location',
            'shop_photo', 'aadhar_card', 'pan_card', 'experience_certificate', 'other_document',
            'shop_photo_url', 'aadhar_card_url', 'pan_card_url', 'experience_certificate_url', 'other_document_url',
            'verification_status', 'rejection_reason', 'submitted_at', 'reviewed_at',
            'is_available', 'portfolio_images', 'rating', 'total_reviews', 'is_subscribed',
            'subscription_plan', 'subscription_expiry', 'total_earnings', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'user', 'username', 'email', 'phone', 'created_at', 'updated_at']
    
    def get_full_name(self, obj):
        name = f"{obj.user.first_name} {obj.user.last_name}".strip()
        return name if name else obj.user.username

    def _get_file_url(self, file_field):
        if file_field and hasattr(file_field, 'url'):
            return file_field.url
        return None

    def get_shop_photo_url(self, obj):
        return self._get_file_url(obj.shop_photo)

    def get_aadhar_card_url(self, obj):
        return self._get_file_url(obj.aadhar_card)

    def get_pan_card_url(self, obj):
        return self._get_file_url(obj.pan_card)

    def get_experience_certificate_url(self, obj):
        return self._get_file_url(obj.experience_certificate)

    def get_other_document_url(self, obj):
        return self._get_file_url(obj.other_document)


class ArtisanVerificationSubmitSerializer(serializers.ModelSerializer):
    """
    Serializer for submitting carpenter workshop location and verification documents.
    """
    class Meta:
        model = CarpenterProfile
        fields = [
            'shop_name', 'craft_specialty', 'experience_years',
            'shop_address', 'city', 'state', 'pincode', 'google_map_location',
            'shop_photo', 'aadhar_card', 'pan_card', 'experience_certificate', 'other_document'
        ]


class SubscriptionSerializer(serializers.ModelSerializer):
    """
    Serializer for Subscription model.
    """
    class Meta:
        model = Subscription
        fields = ['id', 'name', 'plan_type', 'price', 'duration_days', 
                  'features', 'commission_rate', 'is_active', 'created_at']


class LoginSerializer(serializers.Serializer):
    """
    Serializer for user login.
    """
    username = serializers.CharField()
    password = serializers.CharField(write_only=True)


class RegisterSerializer(serializers.Serializer):
    """
    Serializer for user registration.
    Customers set password upfront.
    Artisan Partners do NOT set password upfront; password is auto-generated upon Owner/Admin verification and emailed.
    """
    username = serializers.CharField(min_length=3)
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, required=False, allow_blank=True)
    password_confirm = serializers.CharField(write_only=True, required=False, allow_blank=True)
    first_name = serializers.CharField(required=False, allow_blank=True)
    last_name = serializers.CharField(required=False, allow_blank=True)
    role = serializers.ChoiceField(choices=['customer', 'carpenter'], default='customer')
    phone = serializers.CharField(required=False, allow_blank=True)
    # Carpenter optional initial fields
    shop_name = serializers.CharField(required=False, allow_blank=True)
    craft_specialty = serializers.CharField(required=False, allow_blank=True)
    experience_years = serializers.IntegerField(required=False, default=0)
    
    def validate(self, data):
        role = data.get('role', 'customer')
        password = data.get('password', '')
        password_confirm = data.get('password_confirm', '')

        # Customer requires password setup
        if role == 'customer':
            if not password or len(password) < 8:
                raise serializers.ValidationError({"password": "Password is required and must be at least 8 characters."})
            if password != password_confirm:
                raise serializers.ValidationError({"password_confirm": "Passwords do not match."})

        # prevent duplicate usernames/emails (case‑insensitive checks)
        UserModel = get_user_model()
        if UserModel.objects.filter(username__iexact=data.get('username', '')).exists():
            raise serializers.ValidationError({'username': 'This username is already taken.'})
        if UserModel.objects.filter(email__iexact=data.get('email', '')).exists():
            raise serializers.ValidationError({'email': 'An account with this email already exists.'})
            
        # Verify that the OTP has been successfully verified in the backend for this email and purpose='registration'
        email = data.get('email', '').lower().strip()
        otp_record = OTP.objects.filter(email__iexact=email, purpose='registration', is_verified=True).order_by('-created_at').first()
        if not otp_record or otp_record.is_expired():
            raise serializers.ValidationError({'email': 'Email verification required. Please verify OTP first.'})
            
        return data
    
    def create(self, validated_data):
        import uuid
        validated_data.pop('password_confirm', None)
        shop_name = validated_data.pop('shop_name', '')
        craft_specialty = validated_data.pop('craft_specialty', '')
        experience_years = validated_data.pop('experience_years', 0)

        UserModel = get_user_model()
        # make sure username/email are normalized
        validated_data['username'] = validated_data['username'].lower().strip()
        validated_data['email'] = validated_data['email'].lower().strip()
        
        # If carpenter and no password provided, assign temporary unguessable password until admin approves
        role = validated_data.get('role', 'customer')
        if role == 'carpenter' and not validated_data.get('password'):
            validated_data['password'] = f"TempArtisan#{uuid.uuid4().hex[:12]}"
        
        # Create user
        user = UserModel.objects.create_user(**validated_data)
        
        # If user is a customer, mark is_verified=True directly (since OTP passed)
        # If user is a carpenter, user is created, but carpenter verification is pending admin review
        if user.role == 'customer':
            user.is_verified = True
        else:
            user.is_verified = False  # requires admin approval
            # Create or update CarpenterProfile
            CarpenterProfile.objects.update_or_create(
                user=user,
                defaults={
                    'shop_name': shop_name or (f"{user.first_name}'s Workshop" if user.first_name else 'Artisan Workshop'),
                    'craft_specialty': craft_specialty or 'Solid Teak & Rosewood Furniture',
                    'experience_years': experience_years or 0,
                    'verification_status': 'pending'
                }
            )
        user.save()
        return user


class SendOTPSerializer(serializers.Serializer):
    """
    Serializer for sending OTP to email.
    """
    email = serializers.EmailField()
    purpose = serializers.ChoiceField(
        choices=['registration', 'password_reset', 'email_verification'],
        default='registration'
    )


class VerifyOTPSerializer(serializers.Serializer):
    """
    Serializer for verifying OTP.
    """
    email = serializers.EmailField()
    otp_code = serializers.CharField(max_length=6, min_length=6)
    purpose = serializers.ChoiceField(
        choices=['registration', 'password_reset', 'email_verification']
    )


class OTPSerializer(serializers.ModelSerializer):
    """
    Serializer for OTP model.
    """
    class Meta:
        model = OTP
        fields = ['id', 'email', 'purpose', 'created_at', 'expires_at', 'is_verified']
        read_only_fields = ['id', 'created_at', 'expires_at', 'is_verified']


class AddressBookSerializer(serializers.ModelSerializer):
    class Meta:
        model = AddressBook
        fields = ['id', 'user', 'label', 'detail']
        read_only_fields = ['user']


class SavedCardSerializer(serializers.ModelSerializer):
    class Meta:
        model = SavedCard
        fields = ['id', 'user', 'card_holder', 'card_number_masked', 'expiry_date']
        read_only_fields = ['user']


class LoyaltyProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = LoyaltyProfile
        fields = ['id', 'user', 'points', 'tier', 'referral_code', 'scratched']
        read_only_fields = ['user', 'points', 'tier', 'referral_code']


class FurnitureInventorySerializer(serializers.ModelSerializer):
    class Meta:
        model = FurnitureInventory
        fields = ['id', 'user', 'name', 'purchase_date', 'warranty', 'value', 'maintenance']
        read_only_fields = ['user']


class DesignBoardSerializer(serializers.ModelSerializer):
    class Meta:
        model = DesignBoard
        fields = ['id', 'user', 'name', 'items']
        read_only_fields = ['user']


class HelperSerializer(serializers.ModelSerializer):
    class Meta:
        model = Helper
        fields = ['id', 'carpenter', 'name', 'role', 'phone', 'salary']
        read_only_fields = ['carpenter']


class ArtisanConsultationSerializer(serializers.ModelSerializer):
    """
    Serializer for bespoke artisan consultation requests.
    """
    class Meta:
        model = ArtisanConsultation
        fields = [
            'id', 'name', 'email', 'phone', 'room_type', 
            'wood_preference', 'dimensions_notes', 'carpenter_name', 
            'status', 'admin_notes', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']



