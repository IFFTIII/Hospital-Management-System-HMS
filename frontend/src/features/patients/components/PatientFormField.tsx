import type { ReactNode } from "react";

interface PatientFormFieldProps {
  label: string;
  htmlFor: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}

export function PatientFormField({
  label,
  htmlFor,
  error,
  required = false,
  children,
}: PatientFormFieldProps) {
  return (
    <div className="min-w-0 space-y-2">
      <label
        htmlFor={htmlFor}
        className="block text-sm font-semibold text-(--foreground)"
      >
        {label}
        {required && <span className="ml-1 text-(--danger)">*</span>}
      </label>

      {children}

      {error && (
        <p role="alert" className="text-xs font-medium text-(--danger)">
          {error}
        </p>
      )}
    </div>
  );
}