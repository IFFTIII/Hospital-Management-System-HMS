import type { SelectHTMLAttributes } from "react";

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: readonly SelectOption[];
  placeholder?: string;
  invalid?: boolean;
}

export function Select({ options, placeholder, invalid = false, className = "", ...props }: SelectProps) {
  return (
    <select
      {...props}
      aria-invalid={invalid || props["aria-invalid"] || undefined}
      className={`h-11 w-full rounded-xl border bg-[var(--hms-input-bg)] px-3.5 text-sm text-[var(--hms-text)] outline-none focus:border-[var(--hms-primary)] focus:ring-2 focus:ring-[var(--hms-primary)]/20 disabled:cursor-not-allowed disabled:opacity-60 ${invalid ? "border-red-500" : "border-[var(--hms-border)]"} ${className}`}
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((option) => (
        <option key={option.value} value={option.value} disabled={option.disabled}>{option.label}</option>
      ))}
    </select>
  );
}
