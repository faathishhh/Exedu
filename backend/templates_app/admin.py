from django.contrib import admin
from .models import CVTemplate


@admin.register(CVTemplate)
class CVTemplateAdmin(admin.ModelAdmin):

    list_display = [
        "name",
        "category",
        "is_premium",
        "is_active",
        "created_at",
    ]

    list_filter = [
        "category",
        "is_premium",
        "is_active",
    ]

    search_fields = [
        "name",
        "description",
    ]

    prepopulated_fields = {
        "slug": ("name",)
    }

    readonly_fields = [
        "created_at",
        "updated_at",
    ]