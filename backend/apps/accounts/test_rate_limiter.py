from unittest.mock import Mock

from django.core.cache import caches
from django.test import SimpleTestCase, override_settings

from .rate_limiter import (
    LoginRateLimiter,
    PasswordResetRateLimiter,
    RateLimitBackendUnavailable,
    SignupRateLimiter,
)

TEST_CACHES = {
    "default": {
        "BACKEND": "django.core.cache.backends.locmem.LocMemCache",
        "LOCATION": "hms-login-rate-limiter-tests",
    },
}


@override_settings(CACHES=TEST_CACHES)
class LoginRateLimiterTests(SimpleTestCase):
    """Test login rate limiting and cache failure behavior."""

    def setUp(self):
        self.cache = caches["default"]
        self.cache.clear()

        self.limiter = LoginRateLimiter(
            cache_backend=self.cache,
            secret_key="test-secret-key",
        )

        self.email = "doctor@hospital.com"
        self.ip_address = "192.168.1.10"

    def tearDown(self):
        self.cache.clear()
        super().tearDown()

    def test_new_client_is_not_rate_limited(self):
        self.assertFalse(
            self.limiter.is_limited(
                self.email,
                self.ip_address,
            )
        )

    def test_credential_limit_is_reached_after_five_failures(self):
        for _ in range(4):
            self.limiter.record_failure(
                self.email,
                self.ip_address,
            )

        self.assertFalse(
            self.limiter.is_limited(
                self.email,
                self.ip_address,
            )
        )

        self.limiter.record_failure(
            self.email,
            self.ip_address,
        )

        self.assertTrue(
            self.limiter.is_limited(
                self.email,
                self.ip_address,
            )
        )

    def test_ip_limit_is_reached_after_twenty_failures(self):
        for attempt in range(self.limiter.IP_LIMIT):
            self.limiter.record_failure(
                f"user{attempt}@hospital.com",
                self.ip_address,
            )

        self.assertTrue(
            self.limiter.is_limited(
                "another@hospital.com",
                self.ip_address,
            )
        )

    def test_different_ips_have_independent_counters(self):
        for _ in range(self.limiter.IP_LIMIT):
            self.limiter.record_failure(
                self.email,
                self.ip_address,
            )

        self.assertFalse(
            self.limiter.is_limited(
                self.email,
                "192.168.1.20",
            )
        )

    def test_different_email_addresses_have_independent_credential_counters(
        self,
    ):
        for _ in range(self.limiter.CREDENTIAL_LIMIT):
            self.limiter.record_failure(
                self.email,
                self.ip_address,
            )

        self.assertFalse(
            self.limiter.is_limited(
                "another@hospital.com",
                self.ip_address,
            )
        )

    def test_successful_login_resets_credential_counter(self):
        for _ in range(self.limiter.CREDENTIAL_LIMIT):
            self.limiter.record_failure(
                self.email,
                self.ip_address,
            )

        self.assertTrue(
            self.limiter.is_limited(
                self.email,
                self.ip_address,
            )
        )

        self.limiter.reset(
            self.email,
            self.ip_address,
        )

        self.assertFalse(
            self.limiter.is_limited(
                self.email,
                self.ip_address,
            )
        )

    def test_successful_login_does_not_reset_ip_counter(self):
        for attempt in range(self.limiter.IP_LIMIT):
            self.limiter.record_failure(
                f"user{attempt}@hospital.com",
                self.ip_address,
            )

        self.limiter.reset(
            self.email,
            self.ip_address,
        )

        self.assertTrue(
            self.limiter.is_limited(
                "another@hospital.com",
                self.ip_address,
            )
        )

    def test_cache_keys_do_not_expose_email_or_ip(self):
        ip_key = self.limiter._get_ip_key(
            self.ip_address,
        )

        credential_key = self.limiter._get_credential_key(
            self.email,
            self.ip_address,
        )

        self.assertNotIn(self.email, credential_key)
        self.assertNotIn(self.ip_address, credential_key)
        self.assertNotIn(self.ip_address, ip_key)

    def test_email_is_normalized_when_generating_credential_key(self):
        first_key = self.limiter._get_credential_key(
            "DOCTOR@HOSPITAL.COM",
            self.ip_address,
        )

        second_key = self.limiter._get_credential_key(
            "doctor@hospital.com",
            self.ip_address,
        )

        self.assertEqual(first_key, second_key)

    def test_new_counter_uses_configured_expiration_window(self):
        cache_backend = Mock()
        cache_backend.add.return_value = True

        limiter = LoginRateLimiter(
            cache_backend=cache_backend,
            secret_key="test-secret-key",
        )

        limiter._increment("hms:test-counter")

        cache_backend.add.assert_called_once_with(
            "hms:test-counter",
            1,
            timeout=LoginRateLimiter.WINDOW_SECONDS,
        )

    def test_existing_counter_is_incremented_atomically(self):
        cache_backend = Mock()
        cache_backend.add.return_value = False
        cache_backend.incr.return_value = 2

        limiter = LoginRateLimiter(
            cache_backend=cache_backend,
            secret_key="test-secret-key",
        )

        result = limiter._increment("hms:test-counter")

        self.assertEqual(result, 2)
        cache_backend.incr.assert_called_once_with(
            "hms:test-counter",
        )

    def test_retry_after_returns_zero_when_no_limit_is_exceeded(self):
        self.assertEqual(
            self.limiter.get_retry_after(
                self.email,
                self.ip_address,
            ),
            0,
        )

    def test_retry_after_returns_credential_ttl(self):
        cache_backend = Mock()
        cache_backend.get.side_effect = [1, self.limiter.CREDENTIAL_LIMIT]
        cache_backend.ttl.return_value = 600

        limiter = LoginRateLimiter(
            cache_backend=cache_backend,
            secret_key="test-secret-key",
        )

        retry_after = limiter.get_retry_after(
            self.email,
            self.ip_address,
        )

        self.assertEqual(retry_after, 600)
        cache_backend.ttl.assert_called_once_with(
            limiter._get_credential_key(
                self.email,
                self.ip_address,
            )
        )

    def test_retry_after_uses_longest_ttl_when_both_limits_are_exceeded(
        self,
    ):
        cache_backend = Mock()
        cache_backend.get.side_effect = [
            self.limiter.IP_LIMIT,
            self.limiter.CREDENTIAL_LIMIT,
        ]
        cache_backend.ttl.side_effect = [120, 300]

        limiter = LoginRateLimiter(
            cache_backend=cache_backend,
            secret_key="test-secret-key",
        )

        retry_after = limiter.get_retry_after(
            self.email,
            self.ip_address,
        )

        self.assertEqual(retry_after, 300)
        self.assertEqual(cache_backend.ttl.call_count, 2)

    def test_retry_after_uses_ip_ttl_when_only_ip_limit_is_exceeded(
        self,
    ):
        cache_backend = Mock()
        cache_backend.get.side_effect = [
            self.limiter.IP_LIMIT,
            0,
        ]
        cache_backend.ttl.return_value = 180

        limiter = LoginRateLimiter(
            cache_backend=cache_backend,
            secret_key="test-secret-key",
        )

        retry_after = limiter.get_retry_after(
            self.email,
            self.ip_address,
        )

        self.assertEqual(retry_after, 180)

    def test_retry_after_raises_when_exceeded_counter_has_no_ttl(self):
        cache_backend = Mock()
        cache_backend.get.side_effect = [
            self.limiter.IP_LIMIT,
            0,
        ]
        cache_backend.ttl.return_value = -1

        limiter = LoginRateLimiter(
            cache_backend=cache_backend,
            secret_key="test-secret-key",
        )

        with self.assertRaises(RateLimitBackendUnavailable):
            limiter.get_retry_after(
                self.email,
                self.ip_address,
            )

    def test_cache_failure_during_limit_check_raises_controlled_exception(
        self,
    ):
        cache_backend = Mock()
        cache_backend.get.side_effect = ConnectionError("Redis connection failed.")

        limiter = LoginRateLimiter(
            cache_backend=cache_backend,
            secret_key="test-secret-key",
        )

        with self.assertRaises(RateLimitBackendUnavailable):
            limiter.is_limited(
                self.email,
                self.ip_address,
            )

    def test_cache_failure_during_failure_recording_raises_exception(
        self,
    ):
        cache_backend = Mock()
        cache_backend.add.side_effect = ConnectionError("Redis connection failed.")

        limiter = LoginRateLimiter(
            cache_backend=cache_backend,
            secret_key="test-secret-key",
        )

        with self.assertRaises(RateLimitBackendUnavailable):
            limiter.record_failure(
                self.email,
                self.ip_address,
            )

    def test_cache_failure_during_reset_raises_exception(self):
        cache_backend = Mock()
        cache_backend.delete.side_effect = ConnectionError("Redis connection failed.")

        limiter = LoginRateLimiter(
            cache_backend=cache_backend,
            secret_key="test-secret-key",
        )

        with self.assertRaises(RateLimitBackendUnavailable):
            limiter.reset(
                self.email,
                self.ip_address,
            )


@override_settings(CACHES=TEST_CACHES)
class PasswordResetRateLimiterTests(SimpleTestCase):
    """Test password-reset limits and cache isolation."""

    def setUp(self):
        self.cache = caches["default"]
        self.cache.clear()

        self.limiter = PasswordResetRateLimiter(
            cache_backend=self.cache,
            secret_key="test-secret-key",
        )

        self.email = "doctor@hospital.com"
        self.ip_address = "192.168.1.10"

    def tearDown(self):
        self.cache.clear()
        super().tearDown()

    def test_new_client_is_not_rate_limited(self):
        self.assertFalse(
            self.limiter.is_limited(
                self.email,
                self.ip_address,
            )
        )

    def test_credential_limit_is_reached_after_three_requests(self):
        for _ in range(2):
            self.limiter.record_attempt(
                self.email,
                self.ip_address,
            )

        self.assertFalse(
            self.limiter.is_limited(
                self.email,
                self.ip_address,
            )
        )

        self.limiter.record_attempt(
            self.email,
            self.ip_address,
        )

        self.assertTrue(
            self.limiter.is_limited(
                self.email,
                self.ip_address,
            )
        )

    def test_ip_limit_is_reached_after_ten_requests(self):
        for attempt in range(self.limiter.IP_LIMIT):
            self.limiter.record_attempt(
                f"user{attempt}@hospital.com",
                self.ip_address,
            )

        self.assertTrue(
            self.limiter.is_limited(
                "another@hospital.com",
                self.ip_address,
            )
        )

    def test_different_emails_have_independent_credential_counters(self):
        for _ in range(self.limiter.CREDENTIAL_LIMIT):
            self.limiter.record_attempt(
                self.email,
                self.ip_address,
            )

        self.assertFalse(
            self.limiter.is_limited(
                "another@hospital.com",
                self.ip_address,
            )
        )

    def test_different_ips_have_independent_counters(self):
        for _ in range(self.limiter.IP_LIMIT):
            self.limiter.record_attempt(
                self.email,
                self.ip_address,
            )

        self.assertFalse(
            self.limiter.is_limited(
                self.email,
                "192.168.1.20",
            )
        )

    def test_email_is_normalized_when_generating_credential_key(self):
        first_key = self.limiter._get_credential_key(
            "DOCTOR@HOSPITAL.COM",
            self.ip_address,
        )

        second_key = self.limiter._get_credential_key(
            "doctor@hospital.com",
            self.ip_address,
        )

        self.assertEqual(first_key, second_key)

    def test_cache_keys_do_not_expose_email_or_ip(self):
        ip_key = self.limiter._get_ip_key(
            self.ip_address,
        )

        credential_key = self.limiter._get_credential_key(
            self.email,
            self.ip_address,
        )

        self.assertNotIn(self.email, credential_key)
        self.assertNotIn(self.ip_address, credential_key)
        self.assertNotIn(self.ip_address, ip_key)

    def test_password_reset_counters_are_separate_from_login_counters(
        self,
    ):
        login_limiter = LoginRateLimiter(
            cache_backend=self.cache,
            secret_key="test-secret-key",
        )

        for _ in range(self.limiter.CREDENTIAL_LIMIT):
            self.limiter.record_attempt(
                self.email,
                self.ip_address,
            )

        self.assertFalse(
            login_limiter.is_limited(
                self.email,
                self.ip_address,
            )
        )

        for _ in range(login_limiter.CREDENTIAL_LIMIT):
            login_limiter.record_failure(
                self.email,
                self.ip_address,
            )

        self.assertTrue(
            login_limiter.is_limited(
                self.email,
                self.ip_address,
            )
        )

        self.assertTrue(
            self.limiter.is_limited(
                self.email,
                self.ip_address,
            )
        )

    def test_password_reset_counters_are_separate_from_signup_counters(
        self,
    ):
        signup_limiter = SignupRateLimiter(
            cache_backend=self.cache,
            secret_key="test-secret-key",
        )

        for _ in range(self.limiter.IP_LIMIT):
            self.limiter.record_attempt(
                self.email,
                self.ip_address,
            )

        self.assertFalse(
            signup_limiter.is_limited(
                self.ip_address,
            )
        )

        for _ in range(signup_limiter.IP_LIMIT):
            signup_limiter.record_attempt(
                self.ip_address,
            )

        self.assertTrue(
            signup_limiter.is_limited(
                self.ip_address,
            )
        )

    def test_retry_after_returns_zero_when_no_limit_is_exceeded(self):
        self.assertEqual(
            self.limiter.get_retry_after(
                self.email,
                self.ip_address,
            ),
            0,
        )

    def test_retry_after_returns_credential_ttl(self):
        cache_backend = Mock()
        cache_backend.get.side_effect = [
            0,
            self.limiter.CREDENTIAL_LIMIT,
        ]
        cache_backend.ttl.return_value = 600

        limiter = PasswordResetRateLimiter(
            cache_backend=cache_backend,
            secret_key="test-secret-key",
        )

        retry_after = limiter.get_retry_after(
            self.email,
            self.ip_address,
        )

        self.assertEqual(retry_after, 600)
        cache_backend.ttl.assert_called_once_with(
            limiter._get_credential_key(
                self.email,
                self.ip_address,
            )
        )

    def test_retry_after_uses_longest_ttl_when_both_limits_are_exceeded(
        self,
    ):
        cache_backend = Mock()
        cache_backend.get.side_effect = [
            self.limiter.IP_LIMIT,
            self.limiter.CREDENTIAL_LIMIT,
        ]
        cache_backend.ttl.side_effect = [120, 300]

        limiter = PasswordResetRateLimiter(
            cache_backend=cache_backend,
            secret_key="test-secret-key",
        )

        retry_after = limiter.get_retry_after(
            self.email,
            self.ip_address,
        )

        self.assertEqual(retry_after, 300)
        self.assertEqual(cache_backend.ttl.call_count, 2)

    def test_cache_failure_during_limit_check_raises_controlled_exception(
        self,
    ):
        cache_backend = Mock()
        cache_backend.get.side_effect = ConnectionError("Redis connection failed.")

        limiter = PasswordResetRateLimiter(
            cache_backend=cache_backend,
            secret_key="test-secret-key",
        )

        with self.assertRaises(RateLimitBackendUnavailable):
            limiter.is_limited(
                self.email,
                self.ip_address,
            )

    def test_cache_failure_during_attempt_recording_raises_exception(
        self,
    ):
        cache_backend = Mock()
        cache_backend.add.side_effect = ConnectionError("Redis connection failed.")

        limiter = PasswordResetRateLimiter(
            cache_backend=cache_backend,
            secret_key="test-secret-key",
        )

        with self.assertRaises(RateLimitBackendUnavailable):
            limiter.record_attempt(
                self.email,
                self.ip_address,
            )
