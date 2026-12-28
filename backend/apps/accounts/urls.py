from django.urls import path

from .views import (
    ChangePasswordView,
    CsrfTokenView,
    CurrentUserView,
    ForgotPasswordView,
    InitialSetupView,
    LoginView,
    LogoutView,
    ResetPasswordView,
    SignupView,
)

app_name = "accounts"

urlpatterns = [
    path(
        "csrf/",
        CsrfTokenView.as_view(),
        name="csrf-token",
    ),
    path(
        "login/",
        LoginView.as_view(),
        name="login",
    ),
    path(
        "signup/",
        SignupView.as_view(),
        name="signup",
    ),
    path(
        "forgot-password/",
        ForgotPasswordView.as_view(),
        name="forgot-password",
    ),
    path(
        "reset-password/",
        ResetPasswordView.as_view(),
        name="reset-password",
    ),
    path(
        "logout/",
        LogoutView.as_view(),
        name="logout",
    ),
    path(
        "change-password/",
        ChangePasswordView.as_view(),
        name="change-password",
    ),
    path(
        "me/",
        CurrentUserView.as_view(),
        name="current-user",
    ),
    path(
        "initial-setup/",
        InitialSetupView.as_view(),
        name="initial-setup",
    ),
]
