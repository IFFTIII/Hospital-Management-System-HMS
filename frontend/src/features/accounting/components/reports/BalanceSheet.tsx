import type { FinancialStatementRow } from "../../types/accounting.types";
import { formatAccountingCurrency } from "../../utils/accounting.utils";
export function BalanceSheet({rows}:{rows:FinancialStatementRow[]}) { return <Statement title="Balance Sheet" rows={rows}/>; }
function Statement({title,rows}:{title:string;rows:FinancialStatementRow[]}) { return <section className="space-y-3"><h2 className="text-lg font-bold">{title}</h2><div className="rounded-xl border border-(--border)">{rows.map((r,i)=><div key={`${r.label}-${i}`} className="flex justify-between gap-3 border-b border-(--border) p-3 last:border-0"><span>{r.label}</span><strong>{formatAccountingCurrency(r.amount)}</strong></div>)}</div></section>; }
