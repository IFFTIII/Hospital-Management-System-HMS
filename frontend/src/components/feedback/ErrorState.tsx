import type { ReactNode } from "react";

export interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  action?: ReactNode;
}

export function ErrorState({ title = "Something went wrong", message, onRetry, action }: ErrorStateProps) {
  return (
    <section role="alert" className="rounded-2xl border border-red-500/25 bg-red-500/5 px-5 py-6">
      <h2 className="font-semibold text-[var(--hms-text)]">{title}</h2>
      <p className="mt-1 text-sm text-[var(--hms-text-muted)]">{message}</p>
      {(onRetry || action) && <div className="mt-4 flex flex-wrap gap-2">{onRetry && <button type="button" onClick={onRetry} className="rounded-lg bg-[var(--hms-primary)] px-3 py-2 text-sm font-medium text-white">Try again</button>}{action}</div>}
    </section>
  );
}
