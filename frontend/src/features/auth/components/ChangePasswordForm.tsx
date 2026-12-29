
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
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 motion-safe:animate-[fade-in_600ms_ease-out_both]"
    >
      {/* Introduction */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-(--secondary)/20 bg-(--secondary)/5 px-3 py-1.5 text-xs font-semibold text-(--secondary)">
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="size-3.5"
          >
            <path
              d="M6 8V5.75a4 4 0 0 1 8 0V8m-9 0h10a1.5 1.5 0 0 1 1.5 1.5v5A1.5 1.5 0 0 1 15 16H5a1.5 1.5 0 0 1-1.5-1.5v-5A1.5 1.5 0 0 1 5 8Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Account security
        </div>

        <p className="text-sm leading-6 text-(--muted)">
          Enter your current password and choose a new password for your
          account.
        </p>
      </div>

      {/* Password fields */}
      {passwordFields.map((field, index) => {
        const hasError = Boolean(errors[field.name]);

        return (
          <div
            key={field.name}
            className="space-y-2 motion-safe:animate-[fade-in_600ms_ease-out_both]"
            style={{
              animationDelay: `${index * 90}ms`,
            }}
          >
            <label
              htmlFor={field.name}
              className="block text-sm font-semibold text-(--foreground)"
            >
              {field.label}
            </label>

            <div className="group relative">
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
                aria-invalid={hasError}
                aria-describedby={
                  errors[field.name]
                    ? `${field.name}-error`
                    : undefined
                }
                className={`auth-field hms-input min-h-13 pr-20 transition-all duration-300 ${
                  hasError
                    ? "border-(--danger) shadow-[0_0_0_3px_rgba(220,38,38,0.08)]"
                    : "hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(104,38,61,0.07)] focus:shadow-[0_8px_24px_rgba(104,38,61,0.10)]"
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
                className="absolute inset-y-0 right-3 my-auto flex h-9 items-center justify-center rounded-lg px-3 text-xs font-bold text-(--muted) transition-all duration-200 hover:bg-(--secondary)/10 hover:text-(--primary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--secondary) disabled:cursor-not-allowed disabled:opacity-50"
              >
                {visiblePasswords[field.name] ? "Hide" : "Show"}
              </button>
            </div>

            {field.name === "new_password" && (
              <div className="pt-1 motion-safe:animate-[fade-in_400ms_ease-out_both]">
                <PasswordStrengthIndicator
                  password={credentials.new_password}
                />
              </div>
            )}

            {errors[field.name] && (
              <p
                id={`${field.name}-error`}
                role="alert"
                className="flex items-center gap-2 text-sm font-medium text-(--danger) motion-safe:animate-[fade-in_200ms_ease-out_both]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="size-4 shrink-0"
                >
                  <circle
                    cx="10"
                    cy="10"
                    r="7.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M10 6.5v4m0 2.5h.01"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
                {errors[field.name]}
              </p>
            )}
          </div>
        );
      })}

      {/* Server error */}
      {serverError && (
        <div
          role="alert"
          aria-live="polite"
          className="flex gap-3 rounded-xl border border-(--danger)/30 bg-(--danger)/5 px-4 py-3 shadow-[0_8px_20px_rgba(220,38,38,0.04)] motion-safe:animate-[fade-in_250ms_ease-out_both]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="mt-0.5 size-5 shrink-0 text-(--danger)"
          >
            <circle
              cx="10"
              cy="10"
              r="7.5"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M10 6.5v4m0 2.5h.01"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>

          <p className="text-sm font-medium leading-6 text-(--danger)">
            {serverError}
          </p>
        </div>
      )}

      {/* Submit button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="auth-action hms-button-primary group relative flex min-h-13 w-full items-center justify-center gap-2 overflow-hidden rounded-xl px-5 py-3 text-sm font-bold shadow-[0_10px_25px_rgba(104,38,61,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(104,38,61,0.25)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />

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

            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            >
              <path
                d="M4 10h12m-5-5 5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </>
        )}
      </button>

      {/* Dashboard navigation */}
      <div className="border-t border-(--border) pt-5 text-center">
        <Link
          href="/dashboard/dashboard"
          className="group inline-flex items-center gap-2 text-sm font-bold text-(--primary) transition-colors duration-200 hover:text-(--secondary)"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="size-4 transition-transform duration-200 group-hover:-translate-x-1"
          >
            <path
              d="M16 10H4m5 5-5-5 5-5"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          Back to dashboard
        </Link>
      </div>
    </form>
  );
}
