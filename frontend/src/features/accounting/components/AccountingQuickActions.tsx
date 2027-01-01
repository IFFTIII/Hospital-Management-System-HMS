import Link from "next/link";

const actions = [
  ["Chart of Accounts", "/dashboard/accounting/accounts"],
  ["Create Journal", "/dashboard/accounting/journals/new"],
  ["General Ledger", "/dashboard/accounting/ledger"],
  ["Cash & Bank", "/dashboard/accounting/cash-bank"],
  ["Reconciliation", "/dashboard/accounting/reconciliation"],
  ["Financial Reports", "/dashboard/accounting/reports"],
];

export function AccountingQuickActions() {
  return <section><h2 className="mb-3 text-lg font-semibold text-(--foreground)">Quick actions</h2><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{actions.map(([label, href]) => <Link key={href} href={href} className="rounded-xl border border-(--border) bg-(--surface) p-4 text-sm font-semibold text-(--foreground) transition hover:border-(--primary) hover:bg-(--surface-hover)">{label}<span className="float-right" aria-hidden>→</span></Link>)}</div></section>;
}
