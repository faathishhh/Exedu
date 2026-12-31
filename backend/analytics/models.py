
from django.db import models
from django.conf import settings


# =================================
# CV VIEW ANALYTICS
# =================================

class CVView(models.Model):

    cv = models.ForeignKey(
        "cvs.CV",
        on_delete=models.CASCADE,
        related_name="analytics_views"
    )

    visitor_ip = models.GenericIPAddressField(
        null=True,
        blank=True
    )

    user_agent = models.TextField(
        blank=True
    )

    viewed_at = models.DateTimeField(
        auto_now_add=True
    )

    class Meta:
        ordering = ["-viewed_at"]

    def __str__(self):
        return f"View - {self.cv.title} - {self.viewed_at}"


# =================================
# USER ACTIVITY
# =================================

class UserActivity(models.Model):

    ACTIVITY_CHOICES = [
        ("cv_created", "CV Created"),
        ("cv_updated", "CV Updated"),
        ("cv_published", "CV Published"),
        ("cv_downloaded", "CV Downloaded"),
    ]

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="activities"
    )

    activity_type = models.CharField(
        max_length=30,
        choices=ACTIVITY_CHOICES
    )

    description = models.CharField(
        max_length=255,
        blank=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.user.email} - {self.activity_type}"
