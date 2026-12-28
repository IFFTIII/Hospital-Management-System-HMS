import hashlib
import hmac

from django.conf import settings
from django.core.cache import cache


class RateLimitBackendUnavailable(Exception):
    """Raised when the rate-limit cache cannot be accessed reliably."""


class LoginRateLimiter:
    """
    Manage login attempt limits using Django's configured cache.

    Redis provides shared counters across application workers.
    Email and IP values are hashed before being used in cache keys.

    The limiter fails closed when cache operations fail.
    """

    IP_LIMIT = 20
    CREDENTIAL_LIMIT = 5
    WINDOW_SECONDS = 900

    def __init__(self, cache_backend=None, secret_key=None):
        """
        Initialize the rate limiter.

        Cache and secret key dependencies can be injected for testing.
        """

        self.cache = cache_backend if cache_backend is not None else cache

        self.secret_key = (secret_key if secret_key is not None else settings.SECRET_KEY).encode(
            "utf-8"
        )

    def _cache_call(self, method_name, *args, **kwargs):
        """
        Execute a cache operation and normalize backend failures.

        ValueError is preserved because cache increment operations
        can raise it when a counter expires between operations.
        """

        try:
            method = getattr(self.cache, method_name)

            return method(*args, **kwargs)
        except ValueError:
            raise
        except Exception as exc:
            raise RateLimitBackendUnavailable(
                "The rate-limit cache is unavailable.",
            ) from exc

    def _hash_value(self, value):
        """Create a keyed digest without exposing the original value."""

        return hmac.new(
            self.secret_key,
            value.encode("utf-8"),
            hashlib.sha256,
        ).hexdigest()

    def _get_ip_key(self, ip_address):
        """Build the cache key for an IP address."""

        digest = self._hash_value(ip_address)

        return f"hms:login:ip:{digest}"

    def _get_credential_key(self, email, ip_address):
        """Build the cache key for an email and IP combination."""

        normalized_email = email.strip().lower()

        digest = self._hash_value(f"{normalized_email}:{ip_address}")

        return f"hms:login:credential:{digest}"

    def _get_count(self, key):
        """Return the current counter value."""

        return self._cache_call("get", key, 0)

    def _increment(self, key):
        """
        Atomically increment a counter.

        A new counter is initialized with its expiration window.
        Existing counters retain their original expiration.

        If a counter expires between the increment attempts,
        initialize it again with a fresh expiration window.
        """

        if self._cache_call(
            "add",
            key,
            1,
            timeout=self.WINDOW_SECONDS,
        ):
            return 1

        try:
            return self._cache_call("incr", key)
        except ValueError:
            if self._cache_call(
                "add",
                key,
                1,
                timeout=self.WINDOW_SECONDS,
            ):
                return 1

            try:
                return self._cache_call("incr", key)
            except ValueError as exc:
                raise RateLimitBackendUnavailable(
                    "The rate-limit counter could not be updated.",
                ) from exc

    def is_limited(self, email, ip_address):
        """Check whether either login attempt limit has been reached."""

        ip_key = self._get_ip_key(ip_address)
        credential_key = self._get_credential_key(
            email,
            ip_address,
        )

        ip_attempts = self._get_count(ip_key)
        credential_attempts = self._get_count(credential_key)

        return ip_attempts >= self.IP_LIMIT or credential_attempts >= self.CREDENTIAL_LIMIT

    def get_retry_after(self, email, ip_address):
        """
        Return seconds until all currently exceeded limits expire.

        When both limits are exceeded, the longer remaining TTL
        is returned because both counters must expire before
        another login attempt is permitted.

        A non-positive TTL for an exceeded counter is treated
        as an unreliable cache state.
        """

        limits = (
            (
                self._get_ip_key(ip_address),
                self.IP_LIMIT,
            ),
            (
                self._get_credential_key(
                    email,
                    ip_address,
                ),
                self.CREDENTIAL_LIMIT,
            ),
        )

        retry_after_values = []

        for key, limit in limits:
            attempts = self._get_count(key)

            if attempts < limit:
                continue

            ttl = self._cache_call("ttl", key)

            if not isinstance(ttl, (int, float)) or ttl <= 0:
                raise RateLimitBackendUnavailable(
                    "The rate-limit expiration could not be determined.",
                )

            retry_after_values.append(int(ttl))

        if not retry_after_values:
            return 0

        return max(retry_after_values)

    def record_failure(self, email, ip_address):
        """Record one failed login attempt."""

        ip_key = self._get_ip_key(ip_address)
        credential_key = self._get_credential_key(
            email,
            ip_address,
        )

        self._increment(ip_key)
        self._increment(credential_key)

    def reset(self, email, ip_address):
        """
        Clear the email/IP counter after successful authentication.

        The shared IP counter is intentionally preserved.
        """

        credential_key = self._get_credential_key(
            email,
            ip_address,
        )

        self._cache_call("delete", credential_key)


class SignupRateLimiter(LoginRateLimiter):
    """
    Limit public account registration attempts by client IP.

    Signup counters use a separate cache-key namespace and do not
    affect login counters.
    """

    IP_LIMIT = 5
    WINDOW_SECONDS = 900

    def _get_ip_key(self, ip_address):
        """Build the independent signup IP cache key."""

        digest = self._hash_value(ip_address)

        return f"hms:signup:ip:{digest}"

    def is_limited(self, ip_address):
        """Return whether the IP has reached its signup limit."""

        return (
            self._get_count(
                self._get_ip_key(ip_address),
            )
            >= self.IP_LIMIT
        )

    def get_retry_after(self, ip_address):
        """Return seconds until the signup limit expires."""

        key = self._get_ip_key(ip_address)
        attempts = self._get_count(key)

        if attempts < self.IP_LIMIT:
            return 0

        ttl = self._cache_call("ttl", key)

        if not isinstance(ttl, (int, float)) or ttl <= 0:
            raise RateLimitBackendUnavailable(
                "The signup rate-limit expiration could not be determined.",
            )

        return int(ttl)

    def record_attempt(self, ip_address):
        """Record one signup attempt."""

        self._increment(
            self._get_ip_key(ip_address),
        )


class PasswordResetRateLimiter(LoginRateLimiter):
    """
    Limit password-reset requests by client IP and email/IP combination.

    Requests are counted independently of whether an account exists.
    This helps prevent account enumeration through rate-limit behavior.
    """

    IP_LIMIT = 10
    CREDENTIAL_LIMIT = 3
    WINDOW_SECONDS = 900

    def _get_ip_key(self, ip_address):
        """Build the independent password-reset IP cache key."""

        digest = self._hash_value(ip_address)

        return f"hms:password_reset:ip:{digest}"

    def _get_credential_key(self, email, ip_address):
        """Build the password-reset email/IP cache key."""

        normalized_email = email.strip().lower()

        digest = self._hash_value(
            f"{normalized_email}:{ip_address}",
        )

        return f"hms:password_reset:credential:{digest}"

    def record_attempt(self, email, ip_address):
        """
        Record one password-reset request.

        Call this for every request, regardless of account existence.
        """

        ip_key = self._get_ip_key(ip_address)
        credential_key = self._get_credential_key(
            email,
            ip_address,
        )

        self._increment(ip_key)
        self._increment(credential_key)
