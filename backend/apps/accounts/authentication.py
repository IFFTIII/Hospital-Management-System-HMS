from rest_framework.authentication import SessionAuthentication


class HMSSessionAuthentication(SessionAuthentication):
    """
    Use Django session authentication with an explicit
    authentication challenge for unauthenticated API requests.

    This allows DRF to return HTTP 401 instead of HTTP 403
    when authentication is required but no valid session exists.

    SessionAuthentication retains its normal CSRF enforcement.
    """

    def authenticate_header(self, request):
        return "Session"
