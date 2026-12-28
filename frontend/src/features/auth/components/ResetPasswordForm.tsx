
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { ApiError } from "@/lib/api/api-error";

import { PasswordStrengthIndicator } from "./PasswordStrengthIndicator";
import {
  validateResetPasswordCredentials,
} from "../schemas/auth.schema";
import type {
  ResetPasswordValidationErrors,
} from "../schemas/auth.schema";
import { AuthService } from "../services/auth.service";
import type { ResetPasswordCredentials } from "../types/auth.types";

export function ResetPasswordForm() {
  const searchParams = useSearchParams();

  const [credentials, setCredentials] = useState<ResetPasswordCredentials>(
    () => ({
      uid: searchParams.get("uid") ?? "",
      token: searchParams.get("token") ?? "",
      new_password: "",
      confirm_password: "",
    }),
  );

  const [errors, setErrors] = useState<ResetPasswordValidationErrors>({});
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const hasValidResetLink = Boolean(credentials.uid && credentials.token);

  function handleChange(
    field: "new_password" | "confirm_password",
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

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();

    const validationErrors = validateResetPasswordCredentials(credentials);

    setErrors(validationErrors);
    setServerError("");

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await AuthService.resetPassword(credentials);

      setCredentials((current) => ({
        ...current,
        new_password: "",
        confirm_password: "",
      }));

      setShowPassword(false);
      setShowConfirmPassword(false);
      setSuccessMessage(response.detail);
    } catch (error: unknown) {
      setServerError(
        error instanceof ApiError
          ? error.message
          : "Unable to reset your password. Please request a new reset link and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!hasValidResetLink) {
    return (
      <div className="space-y-5">
        <div
          role="alert"
          className="rounded-xl border border-(--danger)/30 bg-(--danger)/5 px-4 py-4"
        >
          <p className="text-sm font-semibold text-(--danger)">
            Invalid password reset link
          </p>
          <p className="mt-1 text-sm leading-6 text-(--foreground)">
            This link is incomplete or invalid. Request a new password reset
            link to continue.
          </p>
        </div>

        <Link
          href="/auth/forgot-password"
          className="auth-action hms-button-primary flex min-h-12 w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-bold"
        >
          Request a new reset link
        </Link>

        <Link
          href="/auth/login"
          className="block text-center text-sm font-bold text-(--primary) transition-colors hover:text-(--secondary)"
        >
          Return to sign in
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
            Password reset successful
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
      <div className="space-y-2">
        <label
          htmlFor="new_password"
          className="block text-sm font-semibold text-(--foreground)"
        >
          New password
        </label>

        <div className="relative">
          <input
            id="new_password"
            name="new_password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Enter your new password"
            value={credentials.new_password}
            onChange={(event) =>
              handleChange("new_password", event.target.value)
            }
            disabled={isSubmitting}
            required
            aria-invalid={Boolean(errors.new_password)}
            aria-describedby={
              errors.new_password ? "reset-password-error" : undefined
            }
            className={`auth-field hms-input min-h-12 pr-20 ${errors.new_password ? "border-(--danger)" : ""}`}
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

        <PasswordStrengthIndicator password={credentials.new_password} />

        {errors.new_password && (
          <p
            id="reset-password-error"
            role="alert"
            className="text-sm font-medium text-(--danger)"
          >
            {errors.new_password}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label
          htmlFor="confirm_password"
          className="block text-sm font-semibold text-(--foreground)"
        >
          Confirm new password
        </label>

        <div className="relative">
          <input
            id="confirm_password"
            name="confirm_password"
            type={showConfirmPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Re-enter your new password"
            value={credentials.confirm_password}
            onChange={(event) =>
              handleChange("confirm_password", event.target.value)
            }
            disabled={isSubmitting}
            required
            aria-invalid={Boolean(errors.confirm_password)}
            aria-describedby={
              errors.confirm_password
                ? "confirm-password-error"
                : undefined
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
          <p className="text-sm font-medium text-(--danger)">
            {serverError}
          </p>
        </div>
      )}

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
            Resetting password...
          </>
        ) : (
          <>
            Reset password
            <span aria-hidden="true">→</span>
          </>
        )}
      </button>

      <div className="border-t border-(--border) pt-5 text-center">
        <Link
          href="/auth/login"
          className="inline-flex items-center gap-1 text-sm font-bold text-(--primary) transition-colors hover:text-(--secondary)"
        >
          Return to sign in
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </form>
  );
}
