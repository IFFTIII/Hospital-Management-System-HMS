import type { LedgerRow } from "../../types/accounting.types";
export function LedgerTable({ rows }: { rows: LedgerRow[] }) {
  if (!rows.length) return <p className="rounded-xl border border-dashed border-(--border) p-6 text-center text-sm text-(--muted-foreground)">No ledger activity for this selection.</p>;
  return <div className="overflow-x-auto rounded-xl border border-(--border)"><table className="w-full min-w-[700px] text-sm"><thead className="bg-(--surface) text-left"><tr>{["Date","Journal","Description","Debit","Credit","Balance"].map(x=><th key={x} className="p-3">{x}</th>)}</tr></thead><tbody>{rows.map(r=><tr key={r.id} className="border-t border-(--border)"><td className="p-3">{r.date}</td><td className="p-3">{r.journal_number}</td><td className="p-3">{r.description}</td><td className="p-3">{r.debit.toFixed(2)}</td><td className="p-3">{r.credit.toFixed(2)}</td><td className="p-3 font-semibold">{r.running_balance.toFixed(2)}</td></tr>)}</tbody></table></div>;
}
