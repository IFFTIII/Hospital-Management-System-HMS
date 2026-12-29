export interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
}

const sizes = { sm: "size-4 border-2", md: "size-6 border-[3px]", lg: "size-9 border-4" };

export function Spinner({ size = "md", label = "Loading", className = "" }: SpinnerProps) {
  return (
    <span role="status" aria-label={label} className={`inline-flex items-center gap-2 text-sm text-[var(--hms-text-muted)] ${className}`}>
      <span aria-hidden="true" className={`animate-spin rounded-full border-[var(--hms-primary)] border-r-transparent ${sizes[size]}`} />
      <span className="sr-only">{label}</span>
    </span>
  );
}
