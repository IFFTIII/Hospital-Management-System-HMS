import { formatCurrency } from "../../utils/currency.utils";
export function PatientOutstandingBalance({ amount }: { amount: number }) { return <div className="rounded-2xl border border-(--border) bg-(--surface) p-4"><p className="text-sm text-(--muted-foreground)">Outstanding balance</p><p className="mt-1 text-2xl font-bold">{formatCurrency(amount)}</p></div>; }
