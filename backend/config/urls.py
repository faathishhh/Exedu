
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path("admin/", admin.site.urls),

    # Authentication APIs
    path("api/auth/", include("accounts.urls")),

    # Profile API
    path("api/profile/", include("profiles.urls")),

    # CV APIs
    path("api/cvs/", include("cvs.urls")),

    # Templates API
    path("api/templates/", include("templates_app.urls")),

    # Analytics API
    path("api/analytics/", include("analytics.urls")),
]

# Serve uploaded media files during development
if settings.DEBUG:
    urlpatterns += static(
        settings.MEDIA_URL,
        document_root=settings.MEDIA_ROOT
    )
