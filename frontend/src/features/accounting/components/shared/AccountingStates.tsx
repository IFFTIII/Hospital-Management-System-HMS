export function AccountingLoadingState() {
  return <div className="rounded-2xl border border-(--border) bg-(--surface) p-6 text-sm text-(--muted-foreground)">Loading accounting information…</div>;
}
export function AccountingErrorState({ message }: { message: string }) {
  return <div role="alert" className="rounded-2xl border border-red-500/30 bg-red-500/5 p-4 text-sm text-red-600">{message}</div>;
}
export function AccountingEmptyState({ title = "No records found", description = "Records will appear here when available." }: { title?: string; description?: string }) {
  return <div className="rounded-2xl border border-dashed border-(--border) p-8 text-center"><p className="font-semibold text-(--foreground)">{title}</p><p className="mt-1 text-sm text-(--muted-foreground)">{description}</p></div>;
}
