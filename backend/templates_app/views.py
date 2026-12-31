from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from .models import CVTemplate
from .serializers import CVTemplateSerializer


class CVTemplateViewSet(viewsets.ReadOnlyModelViewSet):

    serializer_class = CVTemplateSerializer
    permission_classes = [AllowAny]

    queryset = CVTemplate.objects.filter(
        is_active=True
    )