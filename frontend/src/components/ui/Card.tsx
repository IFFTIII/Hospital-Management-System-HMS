import type { HTMLAttributes, ReactNode } from "react";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  action?: ReactNode;
  contentClassName?: string;
}

export function Card({ title, description, action, children, className = "", contentClassName = "", ...props }: CardProps) {
  return (
    <section {...props} className={`rounded-2xl border border-[var(--hms-border)] bg-[var(--hms-surface)] shadow-sm ${className}`}>
      {(title || description || action) && (
        <header className="flex items-start justify-between gap-4 border-b border-[var(--hms-border)] px-5 py-4">
          <div>
            {title && <h2 className="font-semibold text-[var(--hms-text)]">{title}</h2>}
            {description && <p className="mt-1 text-sm text-[var(--hms-text-muted)]">{description}</p>}
          </div>
          {action}
        </header>
      )}
      <div className={`p-5 ${contentClassName}`}>{children}</div>
    </section>
  );
}
