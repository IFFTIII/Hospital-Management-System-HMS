
import type { AccountingDashboardSummary } from "../types/accounting.types";
import { formatAccountingCurrency } from "../utils/accounting.utils";

export function AccountingStats({
  summary,
}: {
  summary: AccountingDashboardSummary;
}) {
  const stats: [string, string][] = [
    [
      "Total assets",
      formatAccountingCurrency(summary.total_assets ?? 0),
    ],
    [
      "Total liabilities",
      formatAccountingCurrency(summary.total_liabilities ?? 0),
    ],
    [
      "Total income",
      formatAccountingCurrency(summary.total_income ?? 0),
    ],
    [
      "Total expenses",
      formatAccountingCurrency(summary.total_expenses ?? 0),
    ],
    [
      "Cash balance",
      formatAccountingCurrency(summary.cash_balance ?? 0),
    ],
    [
      "Bank balance",
      formatAccountingCurrency(summary.bank_balance ?? 0),
    ],
    [
      "Unposted journals",
      String(summary.unposted_journals ?? 0),
    ],
    [
      "Open periods",
      String(summary.open_periods ?? 0),
    ],
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map(([label, value]) => (
        <div
          key={label}
          className="rounded-2xl border border-(--border) bg-(--surface) p-4"
        >
          <p className="text-sm text-(--muted-foreground)">
            {label}
          </p>

          <p className="mt-2 text-xl font-bold text-(--foreground)">
            {value}
          </p>
        </div>
      ))}
    </div>
  );
}
