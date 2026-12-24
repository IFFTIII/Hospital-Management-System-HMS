from rest_framework.exceptions import NotAuthenticated
from rest_framework.views import exception_handler as drf_exception_handler


def custom_exception_handler(exc, context):
    """
    Format DRF authentication errors using the HMS API error contract.

    Other exceptions retain DRF's default exception response for now.
    """

    response = drf_exception_handler(exc, context)

    if response is None:
        return None

    if isinstance(exc, NotAuthenticated):
        response.data = {
            "error": {
                "code": "authentication_required",
                "message": "Authentication is required.",
            }
        }

    return response
