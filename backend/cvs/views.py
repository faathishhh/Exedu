
from uuid import uuid4
from io import BytesIO
from xml.sax.saxutils import escape

from django.utils.text import slugify
from django.http import HttpResponse
from django.shortcuts import get_object_or_404

from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.generics import RetrieveAPIView
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    HRFlowable,
    KeepTogether,
)

from .models import (
    CV,
    Education,
    Experience,
    Skill,
    Project,
    Certification,
)

from .serializers import (
    CVSerializer,
    PublicCVSerializer,
    EducationSerializer,
    ExperienceSerializer,
    SkillSerializer,
    ProjectSerializer,
    CertificationSerializer,
)

from analytics.models import CVView, UserActivity


# =================================
# ACTIVITY TRACKING HELPER
# =================================

def record_activity(user, activity_type, description):

    UserActivity.objects.create(
        user=user,
        activity_type=activity_type,
        description=description
    )


# =================================
# PDF HELPER FUNCTIONS
# =================================

def pdf_text(value):

    if value is None or value == "":
        return ""

    return escape(str(value))


def add_pdf_section(story, title, items, styles):

    if not items:
        return

    story.append(Spacer(1, 5 * mm))

    story.append(
        Paragraph(
            pdf_text(title.upper()),
            styles["section"]
        )
    )

    story.append(
        HRFlowable(
            width="100%",
            thickness=0.8,
            color=colors.HexColor("#6255E7"),
            spaceAfter=8,
        )
    )

    for item in items:
        story.append(KeepTogether(item))
        story.append(Spacer(1, 3 * mm))


def format_period(start_date, end_date, current=False):

    start = str(start_date) if start_date else ""

    end = "Present" if current else (
        str(end_date) if end_date else ""
    )

    if start and end:
        return f"{start} - {end}"

    return start or end


# =================================
# COMMON PDF GENERATOR
# =================================

def generate_cv_pdf(cv):

    buffer = BytesIO()

    document = SimpleDocTemplate(
        buffer,
        pagesize=A4,
        rightMargin=18 * mm,
        leftMargin=18 * mm,
        topMargin=17 * mm,
        bottomMargin=17 * mm,
        title=cv.title,
        author=cv.user.full_name or cv.user.email,
    )

    base_styles = getSampleStyleSheet()

    styles = {
        "name": ParagraphStyle(
            "CVName",
            parent=base_styles["Title"],
            fontName="Helvetica-Bold",
            fontSize=23,
            leading=28,
            textColor=colors.HexColor("#17182B"),
            alignment=TA_LEFT,
            spaceAfter=5,
        ),

        "professional": ParagraphStyle(
            "ProfessionalTitle",
            parent=base_styles["Normal"],
            fontSize=11,
            leading=15,
            textColor=colors.HexColor("#6255E7"),
            spaceAfter=8,
        ),

        "section": ParagraphStyle(
            "SectionHeading",
            parent=base_styles["Heading2"],
            fontName="Helvetica-Bold",
            fontSize=12,
            leading=16,
            textColor=colors.HexColor("#17182B"),
            spaceBefore=5,
            spaceAfter=5,
        ),

        "item_title": ParagraphStyle(
            "ItemTitle",
            parent=base_styles["Normal"],
            fontName="Helvetica-Bold",
            fontSize=10,
            leading=14,
            textColor=colors.HexColor("#25263A"),
            spaceAfter=2,
        ),

        "body": ParagraphStyle(
            "BodyTextCustom",
            parent=base_styles["BodyText"],
            fontSize=9,
            leading=13,
            textColor=colors.HexColor("#55566A"),
            spaceAfter=3,
        ),

        "small": ParagraphStyle(
            "SmallText",
            parent=base_styles["Normal"],
            fontSize=8,
            leading=11,
            textColor=colors.HexColor("#77788A"),
            spaceAfter=3,
        ),
    }

    story = []

    # =================================
    # PERSONAL INFORMATION
    # =================================

    full_name = cv.user.full_name or cv.user.email

    story.append(
        Paragraph(
            pdf_text(full_name),
            styles["name"]
        )
    )

    if cv.professional_title:
        story.append(
            Paragraph(
                pdf_text(cv.professional_title),
                styles["professional"]
            )
        )

    story.append(
        Paragraph(
            pdf_text(cv.title),
            styles["small"]
        )
    )

    # =================================
    # PROFILE INFORMATION
    # =================================

    profile = getattr(cv.user, "profile", None)

    contact_details = [
        pdf_text(cv.user.email)
    ]

    if profile:

        if profile.phone:
            contact_details.append(
                pdf_text(profile.phone)
            )

        if profile.location:
            contact_details.append(
                pdf_text(profile.location)
            )

        if profile.linkedin_url:
            contact_details.append(
                f"LinkedIn: {pdf_text(profile.linkedin_url)}"
            )

        if profile.portfolio_url:
            contact_details.append(
                f"Portfolio: {pdf_text(profile.portfolio_url)}"
            )

    story.append(
        Paragraph(
            " | ".join(contact_details),
            styles["small"]
        )
    )

    # ABOUT

    if profile and profile.bio:

        add_pdf_section(
            story,
            "About Me",
            [[
                Paragraph(
                    pdf_text(profile.bio),
                    styles["body"]
                )
            ]],
            styles
        )

    story.append(Spacer(1, 3 * mm))

    # =================================
    # EDUCATION
    # =================================

    education_items = []

    for education in cv.education_items.all():

        period = format_period(
            education.start_date,
            education.end_date,
            education.currently_studying
        )

        heading = " - ".join(
            part for part in [
                education.degree,
                education.field_of_study
            ] if part
        )

        item = []

        if heading:
            item.append(
                Paragraph(
                    pdf_text(heading),
                    styles["item_title"]
                )
            )

        if education.institution:
            item.append(
                Paragraph(
                    pdf_text(education.institution),
                    styles["body"]
                )
            )

        if period:
            item.append(
                Paragraph(
                    pdf_text(period),
                    styles["small"]
                )
            )

        if education.description:
            item.append(
                Paragraph(
                    pdf_text(education.description),
                    styles["body"]
                )
            )

        if item:
            education_items.append(item)

    add_pdf_section(
        story,
        "Education",
        education_items,
        styles
    )

    # =================================
    # EXPERIENCE
    # =================================

    experience_items = []

    for experience in cv.experience_items.all():

        period = format_period(
            experience.start_date,
            experience.end_date,
            experience.currently_working
        )

        item = [
            Paragraph(
                pdf_text(experience.job_title),
                styles["item_title"]
            )
        ]

        details = " | ".join(
            part for part in [
                experience.company,
                experience.employment_type,
                experience.location
            ] if part
        )

        if details:
            item.append(
                Paragraph(
                    pdf_text(details),
                    styles["body"]
                )
            )

        if period:
            item.append(
                Paragraph(
                    pdf_text(period),
                    styles["small"]
                )
            )

        if experience.description:
            item.append(
                Paragraph(
                    pdf_text(experience.description),
                    styles["body"]
                )
            )

        experience_items.append(item)

    add_pdf_section(
        story,
        "Experience",
        experience_items,
        styles
    )

    # =================================
    # SKILLS
    # =================================

    skill_items = []

    for skill in cv.skill_items.all():

        skill_text = skill.name

        if skill.level:
            skill_text += f" - {skill.level}"

        skill_items.append([
            Paragraph(
                pdf_text(skill_text),
                styles["body"]
            )
        ])

    add_pdf_section(
        story,
        "Skills",
        skill_items,
        styles
    )

    # =================================
    # PROJECTS
    # =================================

    project_items = []

    for project in cv.project_items.all():

        item = [
            Paragraph(
                pdf_text(project.name),
                styles["item_title"]
            )
        ]

        if project.role:
            item.append(
                Paragraph(
                    pdf_text(project.role),
                    styles["small"]
                )
            )

        if project.technologies:
            item.append(
                Paragraph(
                    f"Technologies: {pdf_text(project.technologies)}",
                    styles["body"]
                )
            )

        if project.description:
            item.append(
                Paragraph(
                    pdf_text(project.description),
                    styles["body"]
                )
            )

        if project.project_url:
            item.append(
                Paragraph(
                    f"Project URL: {pdf_text(project.project_url)}",
                    styles["small"]
                )
            )

        project_items.append(item)

    add_pdf_section(
        story,
        "Projects",
        project_items,
        styles
    )

    # =================================
    # CERTIFICATIONS
    # =================================

    certification_items = []

    for certification in cv.certification_items.all():

        item = [
            Paragraph(
                pdf_text(certification.name),
                styles["item_title"]
            )
        ]

        if certification.issuing_organization:
            item.append(
                Paragraph(
                    pdf_text(certification.issuing_organization),
                    styles["body"]
                )
            )

        if certification.issue_date:
            item.append(
                Paragraph(
                    f"Issued: {pdf_text(certification.issue_date)}",
                    styles["small"]
                )
            )

        if certification.credential_id:
            item.append(
                Paragraph(
                    f"Credential ID: {pdf_text(certification.credential_id)}",
                    styles["small"]
                )
            )

        if certification.credential_url:
            item.append(
                Paragraph(
                    f"Credential URL: {pdf_text(certification.credential_url)}",
                    styles["small"]
                )
            )

        certification_items.append(item)

    add_pdf_section(
        story,
        "Certifications",
        certification_items,
        styles
    )

    # =================================
    # GENERATE PDF RESPONSE
    # =================================

    document.build(story)

    pdf = buffer.getvalue()
    buffer.close()

    filename = f"{slugify(cv.title) or 'cv'}.pdf"

    response = HttpResponse(
        pdf,
        content_type="application/pdf"
    )

    response["Content-Disposition"] = (
        f'attachment; filename="{filename}"'
    )

    return response


# =================================
# CV VIEWSET
# =================================

class CVViewSet(viewsets.ModelViewSet):

    serializer_class = CVSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        return CV.objects.filter(
            user=self.request.user
        ).select_related("template")

    def perform_create(self, serializer):

        title = serializer.validated_data.get(
            "title",
            "Untitled CV"
        )

        slug = f"{slugify(title) or 'cv'}-{uuid4().hex[:8]}"

        cv = serializer.save(
            user=self.request.user,
            slug=slug
        )

        record_activity(
            self.request.user,
            "cv_created",
            f'Created CV "{cv.title}"'
        )

    def perform_update(self, serializer):

        cv = serializer.save()

        record_activity(
            self.request.user,
            "cv_updated",
            f'Updated CV "{cv.title}"'
        )

    @action(detail=True, methods=["post"])
    def publish(self, request, pk=None):

        cv = self.get_object()

        cv.status = "published"
        cv.is_public = True

        cv.save(
            update_fields=[
                "status",
                "is_public",
                "updated_at"
            ]
        )

        record_activity(
            request.user,
            "cv_published",
            f'Published CV "{cv.title}"'
        )

        return Response({
            "message": "CV published successfully.",
            "public_url": f"/api/cvs/public/{cv.slug}/"
        })

    @action(detail=True, methods=["post"])
    def unpublish(self, request, pk=None):

        cv = self.get_object()

        cv.status = "draft"
        cv.is_public = False

        cv.save(
            update_fields=[
                "status",
                "is_public",
                "updated_at"
            ]
        )

        return Response({
            "message": "CV unpublished successfully."
        })


# =================================
# AUTHENTICATED CV PDF EXPORT
# =================================

class CVPDFExportView(RetrieveAPIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, pk=None):

        cv = get_object_or_404(
            CV.objects.filter(
                user=request.user
            ).prefetch_related(
                "education_items",
                "experience_items",
                "skill_items",
                "project_items",
                "certification_items",
            ),
            pk=pk
        )

        response = generate_cv_pdf(cv)

        record_activity(
            request.user,
            "cv_downloaded",
            f'Downloaded CV "{cv.title}" as PDF'
        )

        return response


# =================================
# PUBLIC CV VIEW
# =================================

class PublicCVView(RetrieveAPIView):

    serializer_class = PublicCVSerializer
    permission_classes = [AllowAny]
    lookup_field = "slug"

    queryset = CV.objects.filter(
        status="published",
        is_public=True
    ).select_related(
        "user",
        "user__profile",
        "template"
    ).prefetch_related(
        "education_items",
        "experience_items",
        "skill_items",
        "project_items",
        "certification_items"
    )

    def retrieve(self, request, *args, **kwargs):

        cv = self.get_object()

        CVView.objects.create(
            cv=cv,
            visitor_ip=request.META.get("REMOTE_ADDR"),
            user_agent=request.META.get("HTTP_USER_AGENT", "")
        )

        serializer = self.get_serializer(cv)

        return Response(serializer.data)


# =================================
# PUBLIC CV PDF EXPORT
# =================================

class PublicCVPDFExportView(RetrieveAPIView):

    permission_classes = [AllowAny]

    def get(self, request, slug=None):

        cv = get_object_or_404(
            CV.objects.filter(
                status="published",
                is_public=True
            ).select_related(
                "user",
                "user__profile",
                "template"
            ).prefetch_related(
                "education_items",
                "experience_items",
                "skill_items",
                "project_items",
                "certification_items"
            ),
            slug=slug
        )

        return generate_cv_pdf(cv)


# =================================
# COMMON CV SECTION VIEWSET
# =================================

class OwnedCVSectionViewSet(viewsets.ModelViewSet):

    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        return self.queryset.filter(
            cv__user=self.request.user
        )

    def perform_create(self, serializer):

        section = serializer.save()

        cv = section.cv

        section_name = (
            self.get_serializer_class().Meta.model.__name__
        )

        record_activity(
            self.request.user,
            "cv_updated",
            f'Added {section_name} to CV "{cv.title}"'
        )

    def perform_update(self, serializer):

        section = serializer.save()

        cv = section.cv

        section_name = (
            self.get_serializer_class().Meta.model.__name__
        )

        record_activity(
            self.request.user,
            "cv_updated",
            f'Updated {section_name} in CV "{cv.title}"'
        )

    def perform_destroy(self, instance):

        cv = instance.cv

        section_name = (
            self.get_serializer_class().Meta.model.__name__
        )

        cv_title = cv.title

        instance.delete()

        record_activity(
            self.request.user,
            "cv_updated",
            f'Removed {section_name} from CV "{cv_title}"'
        )


# =================================
# EDUCATION VIEWSET
# =================================

class EducationViewSet(OwnedCVSectionViewSet):

    queryset = Education.objects.all()
    serializer_class = EducationSerializer


# =================================
# EXPERIENCE VIEWSET
# =================================

class ExperienceViewSet(OwnedCVSectionViewSet):

    queryset = Experience.objects.all()
    serializer_class = ExperienceSerializer


# =================================
# SKILL VIEWSET
# =================================

class SkillViewSet(OwnedCVSectionViewSet):

    queryset = Skill.objects.all()
    serializer_class = SkillSerializer


# =================================
# PROJECT VIEWSET
# =================================

class ProjectViewSet(OwnedCVSectionViewSet):

    queryset = Project.objects.all()
    serializer_class = ProjectSerializer


# =================================
# CERTIFICATION VIEWSET
# =================================

class CertificationViewSet(OwnedCVSectionViewSet):

    queryset = Certification.objects.all()
    serializer_class = CertificationSerializer
