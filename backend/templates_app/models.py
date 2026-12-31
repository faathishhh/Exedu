from django.db import models
from django.utils.text import slugify
from uuid import uuid4


class CVTemplate(models.Model):

    CATEGORY_CHOICES = [
        ("professional", "Professional"),
        ("modern", "Modern"),
        ("creative", "Creative"),
        ("minimal", "Minimal"),
        ("academic", "Academic"),
    ]

    name = models.CharField(max_length=150)
    slug = models.SlugField(max_length=180, unique=True, blank=True)
    description = models.TextField(blank=True)

    category = models.CharField(
        max_length=30,
        choices=CATEGORY_CHOICES,
        default="professional"
    )

    preview_image = models.ImageField(
        upload_to="templates/",
        blank=True,
        null=True
    )

    design_config = models.JSONField(default=dict, blank=True)

    is_premium = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["name"]

    def save(self, *args, **kwargs):
        if not self.slug:
            base_slug = slugify(self.name) or "template"
            self.slug = f"{base_slug}-{uuid4().hex[:6]}"

        super().save(*args, **kwargs)

    def __str__(self):
        return self.name    