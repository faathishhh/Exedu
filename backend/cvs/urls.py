
from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import PublicCVPDFExportView
from .views import (
    CVViewSet,
    CVPDFExportView,
    EducationViewSet,
    ExperienceViewSet,
    SkillViewSet,
    ProjectViewSet,
    CertificationViewSet,
    PublicCVView,
)

router = DefaultRouter()

router.register("education", EducationViewSet, basename="education")
router.register("experience", ExperienceViewSet, basename="experience")
router.register("skills", SkillViewSet, basename="skills")
router.register("projects", ProjectViewSet, basename="projects")
router.register("certifications", CertificationViewSet, basename="certification")

router.register("", CVViewSet, basename="cv")

urlpatterns = [
    path(
        "public/<slug:slug>/",
        PublicCVView.as_view(),
        name="public-cv"
    ),
    path(
        "<int:pk>/pdf/",
        CVPDFExportView.as_view(),
        name="cv-pdf-export"
    ),
    path(
    "public/<slug:slug>/pdf/",
    PublicCVPDFExportView.as_view(),
    name="public-cv-pdf"
),
]

urlpatterns += router.urls
