
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { ApiError } from "@/lib/api/api-error";

import { PasswordStrengthIndicator } from "./PasswordStrengthIndicator";

import { useAuth } from "../hooks/useAuth";
import { validateChangePasswordCredentials } from "../schemas/auth.schema";

import type { ChangePasswordCredentials } from "../types/auth.types";

type PasswordField =
  | "current_password"
  | "new_password"
  | "confirm_password";

const initialCredentials: ChangePasswordCredentials = {
  current_password: "",
  new_password: "",
  confirm_password: "",
};

const passwordFields: {
  name: PasswordField;
  label: string;
  autocomplete: "current-password" | "new-password";
  placeholder: string;
}[] = [
  {
    name: "current_password",
    label: "Current password",
    autocomplete: "current-password",
    placeholder: "Enter your current password",
  },
  {
    name: "new_password",
    label: "New password",
    autocomplete: "new-password",
    placeholder: "Enter your new password",
  },
  {
    name: "confirm_password",
    label: "Confirm new password",
    autocomplete: "new-password",
    placeholder: "Confirm your new password",
  },
];

export function ChangePasswordForm() {
  const router = useRouter();
  const { clearAuthentication } = useAuth();

  const [credentials, setCredentials] =
    useState<ChangePasswordCredentials>(initialCredentials);

  const [errors, setErrors] = useState<
    Partial<Record<PasswordField, string>>
  >({});

  const [visiblePasswords, setVisiblePasswords] = useState<
    Record<PasswordField, boolean>
  >({
    current_password: false,
    new_password: false,
    confirm_password: false,
  });

  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(field: PasswordField, value: string): void {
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

  function togglePasswordVisibility(field: PasswordField): void {
    setVisiblePasswords((current) => ({
      ...current,
      [field]: !current[field],
    }));
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();

    const validationErrors =
      validateChangePasswordCredentials(credentials);

    setErrors(validationErrors);
    setServerError("");

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const { AuthService } = await import("../services/auth.service");

      await AuthService.changePassword(credentials);

      setCredentials(initialCredentials);
      clearAuthentication();

      router.replace("/auth/login?passwordChanged=1");
    } catch (error: unknown) {
      setServerError(
        error instanceof ApiError
          ? error.message
          : "Unable to change your password. Please try again.",
      );

      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="space-y-2">
        <p className="text-sm text-(--muted)">
          Enter your current password and choose a new password for your
          account.
        </p>
      </div>

      {passwordFields.map((field) => (
        <div key={field.name} className="space-y-2">
          <label
            htmlFor={field.name}
            className="block text-sm font-semibold text-(--foreground)"
          >
            {field.label}
          </label>

          <div className="relative">
            <input
              id={field.name}
              name={field.name}
              type={visiblePasswords[field.name] ? "text" : "password"}
              autoComplete={field.autocomplete}
              placeholder={field.placeholder}
              value={credentials[field.name]}
              onChange={(event) =>
                handleChange(field.name, event.target.value)
              }
              disabled={isSubmitting}
              required
              aria-invalid={Boolean(errors[field.name])}
              aria-describedby={
                errors[field.name]
                  ? `${field.name}-error`
                  : undefined
              }
              className={`auth-field hms-input min-h-12 pr-20 ${
                errors[field.name] ? "border-(--danger)" : ""
              }`}
            />

            <button
              type="button"
              onClick={() => togglePasswordVisibility(field.name)}
              disabled={isSubmitting}
              aria-label={
                visiblePasswords[field.name]
                  ? `Hide ${field.label.toLowerCase()}`
                  : `Show ${field.label.toLowerCase()}`
              }
              aria-pressed={visiblePasswords[field.name]}
              className="absolute inset-y-0 right-3 my-auto rounded-md px-2 text-xs font-semibold text-(--muted) transition-colors hover:text-(--primary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--secondary)"
            >
              {visiblePasswords[field.name] ? "Hide" : "Show"}
            </button>
          </div>

          {field.name === "new_password" && (
            <PasswordStrengthIndicator
              password={credentials.new_password}
            />
          )}

          {errors[field.name] && (
            <p
              id={`${field.name}-error`}
              role="alert"
              className="text-sm font-medium text-(--danger)"
            >
              {errors[field.name]}
            </p>
          )}
        </div>
      ))}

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
            Updating password...
          </>
        ) : (
          <>
            Update password
            <span aria-hidden="true">→</span>
          </>
        )}
      </button>

      <div className="border-t border-(--border) pt-5 text-center">
        <Link
          href="/dashboard/dashboard"
          className="text-sm font-bold text-(--primary) transition-colors hover:text-(--secondary)"
        >
          ← Back to dashboard
        </Link>
      </div>
    </form>
  );
}
