
from datetime import timedelta

from django.db.models import Count
from django.db.models.functions import TruncDate
from django.utils import timezone

from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from cvs.models import CV
from profiles.models import UserProfile
from .models import CVView, UserActivity


# =================================
# ANALYTICS DASHBOARD
# =================================

class AnalyticsDashboardView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        user = request.user

        # =================================
        # CV STATISTICS
        # =================================

        user_cvs = CV.objects.filter(user=user)

        total_cvs = user_cvs.count()

        draft_cvs = user_cvs.filter(
            status="draft"
        ).count()

        published_cvs = user_cvs.filter(
            status="published",
            is_public=True
        ).count()

        private_cvs = user_cvs.filter(
            status="published",
            is_public=False
        ).count()

        # =================================
        # CV VIEW STATISTICS
        # =================================

        total_views = CVView.objects.filter(
            cv__user=user
        ).count()

        cv_analytics = []

        cvs_with_views = user_cvs.annotate(
            view_count=Count("analytics_views")
        ).order_by("-updated_at")

        for cv in cvs_with_views:

            cv_analytics.append({
                "cv_id": cv.id,
                "title": cv.title,
                "slug": cv.slug,
                "status": cv.status,
                "is_public": cv.is_public,
                "total_views": cv.view_count,
                "created_at": cv.created_at,
                "updated_at": cv.updated_at,
            })

        # =================================
        # DAILY VIEWS - LAST 7 DAYS
        # =================================

        today = timezone.localdate()

        seven_days_ago = today - timedelta(days=6)

        daily_view_records = (
            CVView.objects
            .filter(
                cv__user=user,
                viewed_at__date__gte=seven_days_ago,
                viewed_at__date__lte=today
            )
            .annotate(
                view_date=TruncDate("viewed_at")
            )
            .values("view_date")
            .annotate(total=Count("id"))
            .order_by("view_date")
        )

        views_by_date = {
            item["view_date"]: item["total"]
            for item in daily_view_records
        }

        daily_views = []

        for day_offset in range(7):

            date = seven_days_ago + timedelta(
                days=day_offset
            )

            daily_views.append({
                "date": date.isoformat(),
                "views": views_by_date.get(date, 0)
            })

        # =================================
        # PROFILE COMPLETION
        # =================================

        profile, created = UserProfile.objects.get_or_create(
            user=user
        )

        profile_fields = [
            user.full_name,
            user.email,
            profile.profile_photo,
            profile.phone,
            profile.location,
            profile.professional_title,
            profile.bio,
            profile.linkedin_url,
            profile.portfolio_url,
        ]

        total_profile_fields = len(profile_fields)

        completed_profile_fields = sum(
            1 for field in profile_fields if field
        )

        profile_completion = round(
            (completed_profile_fields / total_profile_fields) * 100
        )

        # =================================
        # RECENT USER ACTIVITY
        # =================================

        recent_activities = UserActivity.objects.filter(
            user=user
        ).order_by("-created_at")[:10]

        activity_data = []

        for activity in recent_activities:

            activity_data.append({
                "id": activity.id,
                "activity_type": activity.activity_type,
                "activity_label": activity.get_activity_type_display(),
                "description": activity.description,
                "created_at": activity.created_at,
            })

        # =================================
        # DASHBOARD RESPONSE
        # =================================

        return Response({

            "cv_statistics": {
                "total_cvs": total_cvs,
                "draft_cvs": draft_cvs,
                "published_cvs": published_cvs,
                "private_published_cvs": private_cvs,
            },

            "total_views": total_views,

            "cv_analytics": cv_analytics,

            "daily_views": daily_views,

            "profile_completion": {
                "percentage": profile_completion,
                "completed_fields": completed_profile_fields,
                "total_fields": total_profile_fields,
            },

            "recent_activities": activity_data,

        })
