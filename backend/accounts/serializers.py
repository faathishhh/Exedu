
from django.contrib.auth import authenticate
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

from .models import User, UserPreference


# =================================
# REGISTER SERIALIZER
# =================================

class RegisterSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        min_length=8,
        style={"input_type": "password"}
    )

    class Meta:
        model = User
        fields = ["id", "full_name", "email", "password"]
        read_only_fields = ["id"]

    def validate_email(self, value):

        email = value.lower().strip()

        if User.objects.filter(email__iexact=email).exists():
            raise serializers.ValidationError(
                "An account with this email already exists."
            )

        return email

    def create(self, validated_data):

        password = validated_data.pop("password")

        return User.objects.create_user(
            password=password,
            **validated_data
        )


# =================================
# LOGIN SERIALIZER
# =================================

class EmailTokenObtainPairSerializer(TokenObtainPairSerializer):

    username_field = User.USERNAME_FIELD

    def validate(self, attrs):

        data = super().validate(attrs)

        data["user"] = {
            "id": self.user.id,
            "full_name": self.user.full_name,
            "email": self.user.email,
            "is_verified": self.user.is_verified,
        }

        return data


# =================================
# USER SERIALIZER
# =================================

class UserSerializer(serializers.ModelSerializer):

    class Meta:
        model = User

        fields = [
            "id",
            "full_name",
            "email",
            "is_verified",
            "created_at",
        ]

        read_only_fields = fields


# =================================
# ACCOUNT SETTINGS SERIALIZER
# =================================

class AccountSettingsSerializer(serializers.ModelSerializer):

    class Meta:
        model = User

        fields = [
            "full_name",
            "email",
        ]

    def validate_email(self, value):

        email = value.lower().strip()

        existing_user = User.objects.filter(
            email__iexact=email
        ).exclude(
            pk=self.instance.pk
        )

        if existing_user.exists():
            raise serializers.ValidationError(
                "This email address is already registered."
            )

        return email


# =================================
# CHANGE PASSWORD SERIALIZER
# =================================

class ChangePasswordSerializer(serializers.Serializer):

    current_password = serializers.CharField(
        write_only=True,
        style={"input_type": "password"}
    )

    new_password = serializers.CharField(
        write_only=True,
        min_length=8,
        style={"input_type": "password"}
    )

    confirm_password = serializers.CharField(
        write_only=True,
        style={"input_type": "password"}
    )

    def validate(self, attrs):

        if attrs["new_password"] != attrs["confirm_password"]:
            raise serializers.ValidationError({
                "confirm_password": "New passwords do not match."
            })

        return attrs

    def validate_current_password(self, value):

        user = self.context["request"].user

        if not user.check_password(value):
            raise serializers.ValidationError(
                "Current password is incorrect."
            )

        return value


# =================================
# ACCOUNT PREFERENCES SERIALIZER
# =================================

class AccountPreferenceSerializer(serializers.ModelSerializer):

    class Meta:
        model = UserPreference

        fields = [
            "email_notifications",
            "weekly_summary_emails",
            "product_updates",
            "profile_visibility",
            "default_dashboard_view",
        ]


# =================================
# DELETE ACCOUNT SERIALIZER
# =================================

class DeleteAccountSerializer(serializers.Serializer):

    password = serializers.CharField(
        write_only=True,
        required=True,
        style={"input_type": "password"}
    )

    def validate_password(self, value):

        user = self.context["request"].user

        if not user.check_password(value):
            raise serializers.ValidationError(
                "Incorrect password. Account deletion failed."
            )

        return value
