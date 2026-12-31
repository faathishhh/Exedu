
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.tokens import RefreshToken

from .models import User, UserPreference

from .serializers import (
    RegisterSerializer,
    EmailTokenObtainPairSerializer,
    UserSerializer,
    AccountSettingsSerializer,
    ChangePasswordSerializer,
    AccountPreferenceSerializer,
    DeleteAccountSerializer,
)


# =================================
# REGISTER
# =================================

class RegisterView(generics.CreateAPIView):

    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]

    def create(self, request, *args, **kwargs):

        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = serializer.save()
        refresh = RefreshToken.for_user(user)

        return Response(
            {
                "message": "Account created successfully.",
                "user": UserSerializer(user).data,
                "tokens": {
                    "refresh": str(refresh),
                    "access": str(refresh.access_token),
                },
            },
            status=status.HTTP_201_CREATED,
        )


# =================================
# LOGIN
# =================================

class LoginView(TokenObtainPairView):

    serializer_class = EmailTokenObtainPairSerializer
    permission_classes = [permissions.AllowAny]


# =================================
# CURRENT USER
# =================================

class CurrentUserView(generics.RetrieveAPIView):

    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        return self.request.user


# =================================
# LOGOUT
# =================================

class LogoutView(APIView):

    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):

        return Response(
            {
                "message": "Logged out successfully. Please clear your tokens."
            },
            status=status.HTTP_200_OK,
        )


# =================================
# ACCOUNT SETTINGS
# =================================

class AccountSettingsView(generics.RetrieveUpdateAPIView):

    serializer_class = AccountSettingsSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        return self.request.user

    def update(self, request, *args, **kwargs):

        partial = kwargs.pop("partial", False)

        instance = self.get_object()

        serializer = self.get_serializer(
            instance,
            data=request.data,
            partial=partial
        )

        serializer.is_valid(raise_exception=True)
        serializer.save()

        return Response({
            "message": "Account settings updated successfully.",
            "user": UserSerializer(instance).data
        })


# =================================
# CHANGE PASSWORD
# =================================

class ChangePasswordView(APIView):

    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):

        serializer = ChangePasswordSerializer(
            data=request.data,
            context={"request": request}
        )

        serializer.is_valid(raise_exception=True)

        request.user.set_password(
            serializer.validated_data["new_password"]
        )

        request.user.save(update_fields=["password"])

        return Response({
            "message": "Password changed successfully. Please log in again."
        })


# =================================
# ACCOUNT PREFERENCES
# =================================

class AccountPreferencesView(APIView):

    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):

        preferences, created = UserPreference.objects.get_or_create(
            user=request.user
        )

        serializer = AccountPreferenceSerializer(preferences)

        return Response(serializer.data, status=status.HTTP_200_OK)

    def patch(self, request):

        preferences, created = UserPreference.objects.get_or_create(
            user=request.user
        )

        serializer = AccountPreferenceSerializer(
            preferences,
            data=request.data,
            partial=True
        )

        serializer.is_valid(raise_exception=True)
        serializer.save()

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )
# =================================
# DELETE ACCOUNT
# =================================

class DeleteAccountView(APIView):

    permission_classes = [permissions.IsAuthenticated]

    def delete(self, request):

        serializer = DeleteAccountSerializer(
            data=request.data,
            context={"request": request}
        )

        serializer.is_valid(raise_exception=True)

        user = request.user
        user.delete()

        return Response(
            {"message": "Your account has been deleted successfully."},
            status=status.HTTP_200_OK
        )