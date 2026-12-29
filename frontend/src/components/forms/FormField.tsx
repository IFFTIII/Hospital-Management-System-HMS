import type { ReactNode } from "react";

export interface FormFieldProps {
  label: string;
  htmlFor: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}

export function FormField({ label, htmlFor, hint, error, required, children, className = "" }: FormFieldProps) {
  const hintId = `${htmlFor}-hint`;
  const errorId = `${htmlFor}-error`;
  return (
    <div className={`grid gap-1.5 ${className}`}>
      <label htmlFor={htmlFor} className="text-sm font-medium text-[var(--hms-text)]">
        {label}{required && <span aria-hidden="true" className="ml-1 text-red-600">*</span>}
      </label>
      {children}
      {error ? <p id={errorId} role="alert" className="text-xs text-red-600">{error}</p> : hint ? <p id={hintId} className="text-xs text-[var(--hms-text-muted)]">{hint}</p> : null}
    </div>
  );
}
