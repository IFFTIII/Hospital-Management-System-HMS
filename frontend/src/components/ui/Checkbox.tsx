import type { InputHTMLAttributes } from "react";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  description?: string;
}

export function Checkbox({ label, description, id, className = "", ...props }: CheckboxProps) {
  const input = (
    <input
      {...props}
      id={id}
      type="checkbox"
      className={`size-4 shrink-0 rounded border-[var(--hms-border)] accent-[var(--hms-primary)] focus-visible:ring-2 focus-visible:ring-[var(--hms-primary)] ${className}`}
    />
  );
  if (!label) return input;
  return (
    <label htmlFor={id} className="flex cursor-pointer items-start gap-2.5 text-sm text-[var(--hms-text)]">
      {input}
      <span className="grid gap-0.5">
        <span>{label}</span>
        {description && <span className="text-xs text-[var(--hms-text-muted)]">{description}</span>}
      </span>
    </label>
  );
}
