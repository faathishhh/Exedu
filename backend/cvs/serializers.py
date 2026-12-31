
from rest_framework import serializers
from django.conf import settings

from .models import (
    CV,
    Education,
    Experience,
    Skill,
    Project,
    Certification,
)

from templates_app.serializers import CVTemplateSerializer


# ==============================
# CV SERIALIZER
# ==============================

class CVSerializer(serializers.ModelSerializer):

    template_details = CVTemplateSerializer(
        source="template",
        read_only=True
    )

    class Meta:
        model = CV

        fields = [
            "id",
            "title",
            "professional_title",
            "slug",
            "status",
            "is_public",
            "template",
            "template_details",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "slug",
            "created_at",
            "updated_at",
        ]

    def validate_template(self, value):
        if value and not value.is_active:
            raise serializers.ValidationError(
                "This template is not available."
            )

        return value


# ==============================
# COMMON CV SECTION SERIALIZER
# ==============================

class CVSectionSerializer(serializers.ModelSerializer):

    cv = serializers.PrimaryKeyRelatedField(
        queryset=CV.objects.all()
    )

    def validate_cv(self, value):
        request = self.context.get("request")

        if request and value.user != request.user:
            raise serializers.ValidationError(
                "You do not have permission to use this CV."
            )

        return value


# ==============================
# EDUCATION SERIALIZER
# ==============================

class EducationSerializer(CVSectionSerializer):

    class Meta:
        model = Education
        fields = "__all__"

        read_only_fields = [
            "id",
            "created_at",
            "updated_at",
        ]


# ==============================
# EXPERIENCE SERIALIZER
# ==============================

class ExperienceSerializer(CVSectionSerializer):

    class Meta:
        model = Experience
        fields = "__all__"

        read_only_fields = [
            "id",
            "created_at",
            "updated_at",
        ]


# ==============================
# SKILL SERIALIZER
# ==============================

class SkillSerializer(CVSectionSerializer):

    class Meta:
        model = Skill
        fields = "__all__"

        read_only_fields = [
            "id",
            "created_at",
            "updated_at",
        ]


# ==============================
# PROJECT SERIALIZER
# ==============================

class ProjectSerializer(CVSectionSerializer):

    class Meta:
        model = Project
        fields = "__all__"

        read_only_fields = [
            "id",
            "created_at",
            "updated_at",
        ]


# ==============================
# CERTIFICATION SERIALIZER
# ==============================

class CertificationSerializer(CVSectionSerializer):

    class Meta:
        model = Certification
        fields = "__all__"

        read_only_fields = [
            "id",
            "created_at",
            "updated_at",
        ]


# ==============================
# PUBLIC CV SERIALIZER
# ==============================

class PublicCVSerializer(serializers.ModelSerializer):

    full_name = serializers.CharField(
        source="user.full_name",
        read_only=True
    )

    profile = serializers.SerializerMethodField()

    education = EducationSerializer(
        source="education_items",
        many=True,
        read_only=True
    )

    experience = ExperienceSerializer(
        source="experience_items",
        many=True,
        read_only=True
    )

    skills = SkillSerializer(
        source="skill_items",
        many=True,
        read_only=True
    )

    projects = ProjectSerializer(
        source="project_items",
        many=True,
        read_only=True
    )

    certifications = CertificationSerializer(
        source="certification_items",
        many=True,
        read_only=True
    )

    template_details = CVTemplateSerializer(
        source="template",
        read_only=True
    )

    # ==============================
    # PROFILE DATA
    # ==============================

    def get_profile(self, obj):

        profile = getattr(
            obj.user,
            "profile",
            None
        )

        if not profile:
            return None

        photo_url = None

        if profile.profile_photo:

            media_path = profile.profile_photo.url

            media_base_url = getattr(
                settings,
                "MEDIA_PUBLIC_BASE_URL",
                ""
            )

            if media_base_url:

                photo_url = (
                    f"{media_base_url.rstrip('/')}/"
                    f"{media_path.lstrip('/')}"
                )

            else:

                request = self.context.get("request")

                if request:
                    photo_url = request.build_absolute_uri(
                        media_path
                    )
                else:
                    photo_url = media_path

        return {
            "full_name": obj.user.full_name,
            "email": obj.user.email,
            "profile_photo": photo_url,
            "phone": profile.phone,
            "location": profile.location,
            "professional_title": profile.professional_title,
            "bio": profile.bio,
            "linkedin_url": profile.linkedin_url,
            "portfolio_url": profile.portfolio_url,
        }

    # ==============================
    # META
    # ==============================

    class Meta:
        model = CV

        fields = [
            "id",
            "title",
            "professional_title",
            "slug",
            "full_name",
            "profile",
            "template_details",
            "education",
            "experience",
            "skills",
            "projects",
            "certifications",
        ]
