import type { CashBankAccount } from "../../types/accounting.types";
import { formatAccountingCurrency } from "../../utils/accounting.utils";
export function CashBankDashboard({ accounts }: { accounts: CashBankAccount[] }) {
 const cash=accounts.filter(a=>a.account_type==="cash").reduce((s,a)=>s+a.current_balance,0);
 const bank=accounts.filter(a=>a.account_type==="bank").reduce((s,a)=>s+a.current_balance,0);
 return <div className="grid gap-3 sm:grid-cols-2"><div className="rounded-xl border border-(--border) bg-(--surface) p-4"><p className="text-sm text-(--muted-foreground)">Cash balance</p><p className="mt-2 text-xl font-bold">{formatAccountingCurrency(cash)}</p></div><div className="rounded-xl border border-(--border) bg-(--surface) p-4"><p className="text-sm text-(--muted-foreground)">Bank balance</p><p className="mt-2 text-xl font-bold">{formatAccountingCurrency(bank)}</p></div></div>;
}
