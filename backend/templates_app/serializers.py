from rest_framework import serializers
from .models import CVTemplate


class CVTemplateSerializer(serializers.ModelSerializer):

    class Meta:
        model = CVTemplate
        fields = [
            "id",
            "name",
            "slug",
            "description",
            "category",
            "preview_image",
            "design_config",
            "is_premium",
            "is_active",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "slug",
            "created_at",
            "updated_at",
        ]