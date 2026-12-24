"""
Production settings for the Hospital Management System.
"""

from .base import *  # noqa: F403
from .base import env

DEBUG = False

# Production hosts must be explicitly configured.
ALLOWED_HOSTS = env.list("DJANGO_ALLOWED_HOSTS")


# Security headers
SECURE_CONTENT_TYPE_NOSNIFF = True
SECURE_REFERRER_POLICY = "same-origin"
X_FRAME_OPTIONS = "DENY"


# HTTPS configuration
SECURE_SSL_REDIRECT = env.bool(
    "DJANGO_SECURE_SSL_REDIRECT",
    default=True,
)

SESSION_COOKIE_SECURE = env.bool(
    "DJANGO_SESSION_COOKIE_SECURE",
    default=True,
)

CSRF_COOKIE_SECURE = env.bool(
    "DJANGO_CSRF_COOKIE_SECURE",
    default=True,
)


# Cookie protection
SESSION_COOKIE_HTTPONLY = True
CSRF_COOKIE_HTTPONLY = True


# HTTP Strict Transport Security (HSTS)
SECURE_HSTS_SECONDS = env.int(
    "DJANGO_SECURE_HSTS_SECONDS",
    default=31536000,
)

SECURE_HSTS_INCLUDE_SUBDOMAINS = True

# Keep disabled until production HTTPS is verified
# across the main domain and all subdomains.
SECURE_HSTS_PRELOAD = False
