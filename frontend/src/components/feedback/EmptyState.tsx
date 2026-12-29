import type { ReactNode } from "react";

export interface EmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
  icon?: ReactNode;
}

export function EmptyState({ title, description, action, icon }: EmptyStateProps) {
  return (
    <div className="flex min-h-52 flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--hms-border)] px-6 py-10 text-center">
      {icon && <div className="mb-3 text-[var(--hms-primary)]">{icon}</div>}
      <h2 className="font-semibold text-[var(--hms-text)]">{title}</h2>
      {description && <p className="mt-1 max-w-md text-sm text-[var(--hms-text-muted)]">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
