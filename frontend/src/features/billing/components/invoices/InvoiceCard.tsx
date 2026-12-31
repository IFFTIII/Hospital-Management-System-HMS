import Link from "next/link";
import type { Invoice } from "../../types/invoice.types";
import { formatCurrency } from "../../utils/currency.utils";
import { InvoiceStatusBadge } from "./InvoiceStatusBadge";
export function InvoiceCard({ invoice }: { invoice: Invoice }) {
  return <Link href={`/dashboard/billing/invoices/${invoice.id}`} className="block rounded-2xl border border-(--border) bg-(--surface) p-4 transition hover:border-burgundy-500/50"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="font-semibold text-(--foreground)">{invoice.invoice_number}</p><p className="mt-1 text-sm text-(--muted-foreground)">{invoice.patient_name} · {invoice.mrn}</p></div><InvoiceStatusBadge status={invoice.status} /></div><div className="mt-4 grid grid-cols-2 gap-3 text-sm"><div><p className="text-(--muted-foreground)">Total</p><p className="font-semibold">{formatCurrency(invoice.total, invoice.currency)}</p></div><div><p className="text-(--muted-foreground)">Balance</p><p className="font-semibold">{formatCurrency(invoice.balance, invoice.currency)}</p></div></div></Link>;
}
