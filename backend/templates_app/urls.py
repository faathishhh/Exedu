from rest_framework.routers import DefaultRouter
from .views import CVTemplateViewSet

router = DefaultRouter()

router.register(
    "",
    CVTemplateViewSet,
    basename="cv-template"
)

urlpatterns = router.urls