
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";

import { ApiError } from "@/lib/api/api-error";

import {
  validateForgotPasswordCredentials,
} from "../schemas/auth.schema";
import type {
  ForgotPasswordValidationErrors,
} from "../schemas/auth.schema";
import { AuthService } from "../services/auth.service";
import type {
  ForgotPasswordCredentials,
} from "../types/auth.types";

export function ForgotPasswordForm() {
  const [credentials, setCredentials] =
    useState<ForgotPasswordCredentials>({
      email: "",
    });

  const [errors, setErrors] =
    useState<ForgotPasswordValidationErrors>({});
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(value: string): void {
    setCredentials({ email: value });

    setErrors((current) => ({
      ...current,
      email: undefined,
    }));

    setServerError("");
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();

    const validationErrors =
      validateForgotPasswordCredentials(credentials);

    setErrors(validationErrors);
    setServerError("");

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await AuthService.forgotPassword({
        email: credentials.email.trim().toLowerCase(),
      });

      setSuccessMessage(response.detail);
    } catch (error: unknown) {
      setServerError(
        error instanceof ApiError
          ? error.message
          : "Unable to process your request. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (successMessage) {
    return (
      <div className="space-y-6">
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-(--secondary)/30 bg-(--secondary)/10 px-5 py-5"
        >
          <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-(--secondary)/15 text-(--secondary)">
            <span
              aria-hidden="true"
              className="text-2xl font-bold"
            >
              ✓
            </span>
          </div>

          <h2 className="text-lg font-bold text-(--foreground)">
            Check your email
          </h2>

          <p className="mt-2 text-sm leading-6 text-(--muted)">
            {successMessage}
          </p>

          <p className="mt-3 text-sm leading-6 text-(--muted)">
            If an account exists for this address, follow the
            instructions in the password-reset email.
          </p>
        </div>

        <Link
          href="/auth/login"
          className="auth-action hms-button-primary flex min-h-12 w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-bold"
        >
          Return to sign in
          <span aria-hidden="true" className="ml-2">
            →
          </span>
        </Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5"
    >
      <div className="space-y-2">
        <label
          htmlFor="forgot-password-email"
          className="block text-sm font-semibold text-(--foreground)"
        >
          Email address
        </label>

        <input
          id="forgot-password-email"
          name="email"
          type="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={254}
          placeholder="you@hospital.com"
          value={credentials.email}
          onChange={(event) => handleChange(event.target.value)}
          disabled={isSubmitting}
          required
          aria-invalid={Boolean(errors.email)}
          aria-describedby={
            errors.email ? "forgot-password-email-error" : undefined
          }
          className={`auth-field hms-input min-h-12 ${
            errors.email ? "border-(--danger)" : ""
          }`}
        />

        {errors.email && (
          <p
            id="forgot-password-email-error"
            role="alert"
            className="text-sm font-medium text-(--danger)"
          >
            {errors.email}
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
            Sending request...
          </>
        ) : (
          <>
            Send password-reset link
            <span aria-hidden="true">→</span>
          </>
        )}
      </button>

      <div className="border-t border-(--border) pt-5 text-center">
        <Link
          href="/auth/login"
          className="inline-flex items-center gap-1 text-sm font-bold text-(--primary) transition-colors hover:text-(--secondary)"
        >
          <span aria-hidden="true">←</span>
          Back to sign in
        </Link>
      </div>
    </form>
  );
}
