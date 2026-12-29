import type { InputHTMLAttributes } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
}

export function Input({ invalid = false, className = "", ...props }: InputProps) {
  return (
    <input
      {...props}
      aria-invalid={invalid || props["aria-invalid"] || undefined}
      className={`h-11 w-full rounded-xl border bg-[var(--hms-input-bg)] px-3.5 text-sm text-[var(--hms-text)] outline-none transition placeholder:text-[var(--hms-text-muted)] focus:border-[var(--hms-primary)] focus:ring-2 focus:ring-[var(--hms-primary)]/20 disabled:cursor-not-allowed disabled:opacity-60 ${invalid ? "border-red-500" : "border-[var(--hms-border)]"} ${className}`}
    />
  );
}
