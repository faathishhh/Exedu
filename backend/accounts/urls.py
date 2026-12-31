
from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView

from .views import (
    RegisterView,
    LoginView,
    CurrentUserView,
    LogoutView,
    AccountSettingsView,
    ChangePasswordView,
    AccountPreferencesView,
    DeleteAccountView,
)

urlpatterns = [
    path("register/", RegisterView.as_view(), name="register"),
    path("login/", LoginView.as_view(), name="login"),
    path("logout/", LogoutView.as_view(), name="logout"),
    path("me/", CurrentUserView.as_view(), name="current-user"),
    path("refresh/", TokenRefreshView.as_view(), name="token-refresh"),
    path("preferences/", AccountPreferencesView.as_view(), name="account-preferences"),

    path(
        "settings/",
        AccountSettingsView.as_view(),
        name="account-settings"
    ),

    path(
        "change-password/",
        ChangePasswordView.as_view(),
        name="change-password"
    ),
    path("delete-account/", DeleteAccountView.as_view(), name="delete-account"),
]
