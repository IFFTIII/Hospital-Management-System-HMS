import type { InvoiceStatus } from "../../types/invoice.types";
const styles: Record<InvoiceStatus, string> = { pending: "bg-amber-500/10 text-amber-700", partially_paid: "bg-blue-500/10 text-blue-700", paid: "bg-emerald-500/10 text-emerald-700", cancelled: "bg-gray-500/10 text-gray-600", refunded: "bg-purple-500/10 text-purple-700" };
export function InvoiceStatusBadge({ status }: { status: InvoiceStatus }) { return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status]}`}>{status.replaceAll("_", " ")}</span>; }
