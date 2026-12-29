import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const base = "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hms-primary)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";
const variants: Record<ButtonVariant, string> = {
  primary: "bg-[var(--hms-primary)] text-white hover:brightness-110",
  secondary: "bg-[var(--hms-surface-muted)] text-[var(--hms-text)] hover:brightness-95",
  outline: "border border-[var(--hms-border)] bg-transparent text-[var(--hms-text)] hover:bg-[var(--hms-surface-muted)]",
  ghost: "bg-transparent text-[var(--hms-text)] hover:bg-[var(--hms-surface-muted)]",
  danger: "bg-red-600 text-white hover:bg-red-700",
};
const sizes: Record<ButtonSize, string> = {
  sm: "min-h-9 px-3 text-sm",
  md: "min-h-10 px-4 text-sm",
  lg: "min-h-12 px-5 text-base",
};

export function Button({
  variant = "primary", size = "md", loading = false, disabled,
  leftIcon, rightIcon, children, className = "", type = "button", ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {loading ? <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent" /> : leftIcon}
      {loading ? "Please wait…" : children}
      {!loading && rightIcon}
    </button>
  );
}
