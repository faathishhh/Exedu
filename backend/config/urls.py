
from django.contrib import admin
from django.urls import path, include, re_path
from django.conf import settings
from django.views.static import serve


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

# Serve uploaded media files
# Development and temporary production testing
urlpatterns += [
    re_path(
        r"^media/(?P<path>.*)$",
        serve,
        {
            "document_root": settings.MEDIA_ROOT,
        },
    ),
]
