
import type { BillingDashboardSummary } from "../types/billing.types";
import { formatCurrency } from "../utils/currency.utils";

export function BillingStats({
  summary,
}: {
  summary: BillingDashboardSummary;
}) {
  const stats = [
    {
      label: "Today's collections",
      value: formatCurrency(summary.collected_today),
    },
    {
      label: "Pending invoices",
      value: String(summary.pending_invoice_count),
    },
    {
      label: "Paid invoices",
      value: String(summary.paid_invoice_count),
    },
    {
      label: "Refund requests",
      value: String(summary.pending_refunds),
    },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl border border-(--border) bg-(--surface) p-4"
        >
          <p className="text-sm text-(--muted-foreground)">
            {item.label}
          </p>

          <p className="mt-2 text-2xl font-bold text-(--foreground)">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}
