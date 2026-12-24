from django.conf import settings


class SessionActivityMiddleware:
    """
    Refresh authenticated session expiry after each request.

    Anonymous requests do not extend authenticated sessions.
    """

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        response = self.get_response(request)

        if request.user.is_authenticated and request.session.session_key:
            request.session.set_expiry(
                settings.SESSION_COOKIE_AGE,
            )

            request.session.modified = True

        return response
