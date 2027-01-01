"use client";

import { useAccountingDashboard } from "../hooks/useAccounting";
import { AccountingStats } from "./AccountingStats";
import { AccountingQuickActions } from "./AccountingQuickActions";
import { AccountingEmptyState, AccountingErrorState, AccountingLoadingState } from "./shared/AccountingStates";

export function AccountingDashboard() {
  const { data, loading, error, reload } = useAccountingDashboard();
  return <main className="space-y-6">
    <header><p className="text-sm font-medium text-(--muted-foreground)">Finance</p><h1 className="mt-1 text-2xl font-bold text-(--foreground)">Accounting</h1><p className="mt-1 text-sm text-(--muted-foreground)">Manage accounts, journals, ledgers and financial reporting.</p></header>
    {loading && <AccountingLoadingState />}
    {error && <div className="space-y-2"><AccountingErrorState message={error} /><button onClick={() => void reload()} className="text-sm font-semibold text-(--primary)">Try again</button></div>}
    {!loading && !error && data && <AccountingStats summary={data} />}
    {!loading && !error && !data && <AccountingEmptyState title="Accounting summary unavailable" />}
    <AccountingQuickActions />
  </main>;
}
