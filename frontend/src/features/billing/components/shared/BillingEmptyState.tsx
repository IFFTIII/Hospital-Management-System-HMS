export function BillingEmptyState({ title = "No records found", description = "There are no records to display." }: { title?: string; description?: string }) {
  return <div className="rounded-2xl border border-dashed border-(--border) px-6 py-12 text-center"><p className="font-semibold text-(--foreground)">{title}</p><p className="mt-1 text-sm text-(--muted-foreground)">{description}</p></div>;
}
