import type { Refund } from "../../types/refund.types";
import { formatCurrency } from "../../utils/currency.utils";
import { RefundStatusBadge } from "./RefundStatusBadge";
export function RefundDetails({ refund }: { refund: Refund }) { return <section className="rounded-2xl border border-(--border) bg-(--surface) p-5"><div className="flex justify-between"><h2 className="font-semibold">Refund · {refund.invoice_number}</h2><RefundStatusBadge status={refund.status}/></div><p className="mt-3 text-2xl font-bold">{formatCurrency(refund.amount)}</p><p className="mt-2 text-sm">{refund.reason}</p><p className="mt-2 text-xs text-(--muted-foreground)">{new Date(refund.requested_at).toLocaleString()}</p></section>; }
