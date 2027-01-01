
from rest_framework import serializers
from django.conf import settings

from .models import UserProfile


class PublicMediaImageField(serializers.ImageField):

    def to_representation(self, value):
        if not value:
            return None

        request = self.context.get("request")
        media_url = value.url

        media_base_url = getattr(
            settings,
            "MEDIA_PUBLIC_BASE_URL",
            ""
        )

        if media_base_url:
            return (
                f"{media_base_url.rstrip('/')}/"
                f"{media_url.lstrip('/')}"
            )

        if request:
            return request.build_absolute_uri(media_url)

        return media_url


class UserProfileSerializer(serializers.ModelSerializer):

    email = serializers.EmailField(
        source="user.email",
        read_only=True
    )

    full_name = serializers.CharField(
        source="user.full_name",
        read_only=True
    )

    profile_photo = PublicMediaImageField(
        required=False,
        allow_null=True
    )

    class Meta:
        model = UserProfile

        fields = [
            "id",
            "email",
            "full_name",
            "profile_photo",
            "phone",
            "location",
            "professional_title",
            "bio",
            "linkedin_url",
            "portfolio_url",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "email",
            "full_name",
            "created_at",
            "updated_at",
        ]
