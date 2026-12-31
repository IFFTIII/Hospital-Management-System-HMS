import type { PaymentStatus } from "../../types/payment.types";
const styles: Record<PaymentStatus, string> = { pending: "bg-amber-500/10 text-amber-700", paid: "bg-emerald-500/10 text-emerald-700", failed: "bg-red-500/10 text-red-700", refunded: "bg-purple-500/10 text-purple-700", partially_refunded: "bg-blue-500/10 text-blue-700" };
export function PaymentStatusBadge({ status }: { status: PaymentStatus }) { return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status]}`}>{status.replaceAll("_", " ")}</span>; }
