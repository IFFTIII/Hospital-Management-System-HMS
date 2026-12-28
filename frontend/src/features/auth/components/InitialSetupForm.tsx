
"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";

import { ApiError } from "@/lib/api/api-error";

import { PasswordStrengthIndicator } from "./PasswordStrengthIndicator";
import { validateInitialSetupCredentials } from "../schemas/auth.schema";
import type { InitialSetupValidationErrors } from "../schemas/auth.schema";
import { AuthService } from "../services/auth.service";
import type { InitialSetupCredentials } from "../types/auth.types";

export function InitialSetupForm() {
  const [credentials, setCredentials] = useState<InitialSetupCredentials>({
    first_name: "",
    last_name: "",
    email: "",
    bootstrap_secret: "",
    password: "",
    confirm_password: "",
  });

  const [errors, setErrors] = useState<InitialSetupValidationErrors>({});
  const [isCheckingAvailability, setIsCheckingAvailability] = useState(true);
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null);
  const [availabilityError, setAvailabilityError] = useState("");
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showBootstrapSecret, setShowBootstrapSecret] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [availabilityAttempt, setAvailabilityAttempt] = useState(0);

  useEffect(() => {
    let isActive = true;

    AuthService.getInitialSetupAvailability()
      .then((response) => {
        if (isActive) {
          setIsAvailable(response.available);
        }
      })
      .catch((error: unknown) => {
        if (isActive) {
          setAvailabilityError(
            error instanceof ApiError
              ? error.message
              : "Unable to check initial setup availability. Please try again.",
          );
        }
      })
      .finally(() => {
        if (isActive) {
          setIsCheckingAvailability(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, [availabilityAttempt]);

  function handleChange(
    field: keyof InitialSetupCredentials,
    value: string,
  ): void {
    setCredentials((current) => ({
      ...current,
      [field]: value,
    }));

    setErrors((current) => ({
      ...current,
      [field]: undefined,
    }));

    setServerError("");
  }

  function handleAvailabilityRetry(): void {
    setAvailabilityError("");
    setIsAvailable(null);
    setIsCheckingAvailability(true);
    setAvailabilityAttempt((attempt) => attempt + 1);
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();

    const validationErrors = validateInitialSetupCredentials(credentials);

    setErrors(validationErrors);
    setServerError("");

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await AuthService.createInitialAdministrator({
        ...credentials,
        first_name: credentials.first_name.trim(),
        last_name: credentials.last_name.trim(),
        email: credentials.email.trim().toLowerCase(),
      });

      setCredentials((current) => ({
        ...current,
        bootstrap_secret: "",
        password: "",
        confirm_password: "",
      }));

      setShowBootstrapSecret(false);
      setShowPassword(false);
      setShowConfirmPassword(false);
      setSuccessMessage(response.detail);
    } catch (error: unknown) {
      setServerError(
        error instanceof ApiError
          ? error.message
          : "Unable to create the initial administrator. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isCheckingAvailability) {
    return (
      <div
        className="flex min-h-48 flex-col items-center justify-center gap-4"
        role="status"
        aria-live="polite"
      >
        <span
          aria-hidden="true"
          className="auth-spinner size-9 rounded-full border-2 border-(--border) border-t-(--primary)"
        />
        <p className="text-sm text-(--muted)">
          Checking administrator setup availability...
        </p>
      </div>
    );
  }

  if (availabilityError) {
    return (
      <div className="space-y-5">
        <div
          role="alert"
          className="rounded-xl border border-(--danger)/30 bg-(--danger)/5 px-4 py-4"
        >
          <p className="text-sm font-semibold text-(--danger)">
            Setup availability could not be checked.
          </p>
          <p className="mt-1 text-sm leading-6 text-(--foreground)">
            {availabilityError}
          </p>
        </div>

        <button
          type="button"
          onClick={handleAvailabilityRetry}
          className="auth-action hms-button-primary flex min-h-12 w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-bold"
        >
          Try again
        </button>

        <Link
          href="/auth/login"
          className="block text-center text-sm font-bold text-(--primary) transition-colors hover:text-(--secondary)"
        >
          Return to sign in
        </Link>
      </div>
    );
  }

  if (!isAvailable) {
    return (
      <div className="space-y-5">
        <div className="rounded-xl border border-(--border) bg-(--surface-secondary) px-4 py-5">
          <div className="mb-3 flex size-11 items-center justify-center rounded-full bg-(--secondary)/15 text-(--secondary)">
            <span aria-hidden="true" className="text-xl font-bold">
              ✓
            </span>
          </div>

          <h2 className="text-base font-bold text-(--foreground)">
            Initial setup is unavailable
          </h2>

          <p className="mt-2 text-sm leading-6 text-(--muted)">
            An administrator account has already been created or initial setup
            is no longer available. Sign in using your administrator
            credentials.
          </p>
        </div>

        <Link
          href="/auth/login"
          className="auth-action hms-button-primary flex min-h-12 w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-bold"
        >
          Go to sign in
          <span aria-hidden="true" className="ml-2">
            →
          </span>
        </Link>
      </div>
    );
  }

  if (successMessage) {
    return (
      <div className="space-y-6">
        <div className="rounded-xl border border-(--secondary)/30 bg-(--secondary)/10 px-5 py-5">
          <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-(--secondary)/15 text-(--secondary)">
            <span aria-hidden="true" className="text-2xl font-bold">
              ✓
            </span>
          </div>

          <h2 className="text-lg font-bold text-(--foreground)">
            Administrator created successfully
          </h2>

          <p className="mt-2 text-sm leading-6 text-(--muted)">
            {successMessage}
          </p>
        </div>

        <Link
          href="/auth/login"
          className="auth-action hms-button-primary flex min-h-12 w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-bold"
        >
          Continue to sign in
          <span aria-hidden="true" className="ml-2">
            →
          </span>
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="first_name"
            className="block text-sm font-semibold text-(--foreground)"
          >
            First name
          </label>
          <input
            id="first_name"
            name="first_name"
            type="text"
            autoComplete="given-name"
            maxLength={150}
            placeholder="Enter first name"
            value={credentials.first_name}
            onChange={(event) => handleChange("first_name", event.target.value)}
            disabled={isSubmitting}
            required
            aria-invalid={Boolean(errors.first_name)}
            aria-describedby={
              errors.first_name ? "first-name-error" : undefined
            }
            className={`auth-field hms-input min-h-12 ${errors.first_name ? "border-(--danger)" : ""}`}
          />
          {errors.first_name && (
            <p
              id="first-name-error"
              role="alert"
              className="text-sm font-medium text-(--danger)"
            >
              {errors.first_name}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="last_name"
            className="block text-sm font-semibold text-(--foreground)"
          >
            Last name
          </label>
          <input
            id="last_name"
            name="last_name"
            type="text"
            autoComplete="family-name"
            maxLength={150}
            placeholder="Enter last name"
            value={credentials.last_name}
            onChange={(event) => handleChange("last_name", event.target.value)}
            disabled={isSubmitting}
            required
            aria-invalid={Boolean(errors.last_name)}
            aria-describedby={errors.last_name ? "last-name-error" : undefined}
            className={`auth-field hms-input min-h-12 ${errors.last_name ? "border-(--danger)" : ""}`}
          />
          {errors.last_name && (
            <p
              id="last-name-error"
              role="alert"
              className="text-sm font-medium text-(--danger)"
            >
              {errors.last_name}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="email"
          className="block text-sm font-semibold text-(--foreground)"
        >
          Administrator email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={254}
          placeholder="admin@hospital.com"
          value={credentials.email}
          onChange={(event) => handleChange("email", event.target.value)}
          disabled={isSubmitting}
          required
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "setup-email-error" : undefined}
          className={`auth-field hms-input min-h-12 ${errors.email ? "border-(--danger)" : ""}`}
        />
        {errors.email && (
          <p
            id="setup-email-error"
            role="alert"
            className="text-sm font-medium text-(--danger)"
          >
            {errors.email}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label
          htmlFor="bootstrap_secret"
          className="block text-sm font-semibold text-(--foreground)"
        >
          Initial setup bootstrap secret
        </label>
        <div className="relative">
          <input
            id="bootstrap_secret"
            name="bootstrap_secret"
            type={showBootstrapSecret ? "text" : "password"}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="Enter the server-configured bootstrap secret"
            value={credentials.bootstrap_secret}
            onChange={(event) =>
              handleChange("bootstrap_secret", event.target.value)
            }
            disabled={isSubmitting}
            required
            aria-invalid={Boolean(errors.bootstrap_secret)}
            aria-describedby={
              errors.bootstrap_secret
                ? "bootstrap-secret-error"
                : "bootstrap-secret-help"
            }
            className={`auth-field hms-input min-h-12 pr-20 ${errors.bootstrap_secret ? "border-(--danger)" : ""}`}
          />
          <button
            type="button"
            onClick={() => setShowBootstrapSecret((current) => !current)}
            disabled={isSubmitting}
            aria-label={
              showBootstrapSecret
                ? "Hide bootstrap secret"
                : "Show bootstrap secret"
            }
            aria-pressed={showBootstrapSecret}
            className="absolute inset-y-0 right-3 my-auto rounded-md px-2 text-xs font-semibold text-(--muted) hover:text-(--primary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--secondary)"
          >
            {showBootstrapSecret ? "Hide" : "Show"}
          </button>
        </div>
        {errors.bootstrap_secret && (
          <p
            id="bootstrap-secret-error"
            role="alert"
            className="text-sm font-medium text-(--danger)"
          >
            {errors.bootstrap_secret}
          </p>
        )}
        <p
          id="bootstrap-secret-help"
          className="text-xs leading-5 text-(--muted)"
        >
          Obtain this one-time setup secret from the system administrator. It is
          configured on the server and is not your Django SECRET_KEY.
        </p>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="password"
          className="block text-sm font-semibold text-(--foreground)"
        >
          Password
        </label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Create a secure password"
            value={credentials.password}
            onChange={(event) => handleChange("password", event.target.value)}
            disabled={isSubmitting}
            required
            aria-invalid={Boolean(errors.password)}
            aria-describedby={
              errors.password ? "setup-password-error" : undefined
            }
            className={`auth-field hms-input min-h-12 pr-20 ${errors.password ? "border-(--danger)" : ""}`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            disabled={isSubmitting}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="absolute inset-y-0 right-3 my-auto rounded-md px-2 text-xs font-semibold text-(--muted) hover:text-(--primary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--secondary)"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <PasswordStrengthIndicator password={credentials.password} />

        {errors.password && (
          <p
            id="setup-password-error"
            role="alert"
            className="text-sm font-medium text-(--danger)"
          >
            {errors.password}
          </p>
        )}
        <p className="text-xs leading-5 text-(--muted)">
          Your password will be checked against the hospital server&apos;s
          password security requirements.
        </p>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="confirm_password"
          className="block text-sm font-semibold text-(--foreground)"
        >
          Confirm password
        </label>
        <div className="relative">
          <input
            id="confirm_password"
            name="confirm_password"
            type={showConfirmPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Re-enter your password"
            value={credentials.confirm_password}
            onChange={(event) =>
              handleChange("confirm_password", event.target.value)
            }
            disabled={isSubmitting}
            required
            aria-invalid={Boolean(errors.confirm_password)}
            aria-describedby={
              errors.confirm_password ? "confirm-password-error" : undefined
            }
            className={`auth-field hms-input min-h-12 pr-20 ${errors.confirm_password ? "border-(--danger)" : ""}`}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword((current) => !current)}
            disabled={isSubmitting}
            aria-label={
              showConfirmPassword
                ? "Hide confirm password"
                : "Show confirm password"
            }
            aria-pressed={showConfirmPassword}
            className="absolute inset-y-0 right-3 my-auto rounded-md px-2 text-xs font-semibold text-(--muted) hover:text-(--primary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--secondary)"
          >
            {showConfirmPassword ? "Hide" : "Show"}
          </button>
        </div>
        {errors.confirm_password && (
          <p
            id="confirm-password-error"
            role="alert"
            className="text-sm font-medium text-(--danger)"
          >
            {errors.confirm_password}
          </p>
        )}
      </div>

      {serverError && (
        <div
          role="alert"
          aria-live="polite"
          className="rounded-xl border border-(--danger)/30 bg-(--danger)/5 px-4 py-3"
        >
          <p className="text-sm font-medium text-(--danger)">{serverError}</p>
        </div>
      )}

      <div className="rounded-xl border border-(--border) bg-(--surface-secondary) px-4 py-3">
        <p className="text-xs leading-5 text-(--muted)">
          This one-time setup creates the hospital&apos;s initial administrator.
          The server controls whether setup is still available.
        </p>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="auth-action hms-button-primary flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold shadow-md disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <span
              aria-hidden="true"
              className="auth-spinner size-4 rounded-full border-2 border-white/40 border-t-white"
            />
            Creating administrator...
          </>
        ) : (
          <>
            Create initial administrator
            <span aria-hidden="true">→</span>
          </>
        )}
      </button>

      <div className="border-t border-(--border) pt-5 text-center">
        <p className="text-sm text-(--muted)">
          Already have an administrator account?
        </p>
        <Link
          href="/auth/login"
          className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-(--primary) transition-colors hover:text-(--secondary)"
        >
          Return to sign in
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </form>
  );
}
