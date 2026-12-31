import type { Refund } from "../../types/refund.types";
import { formatCurrency } from "../../utils/currency.utils";
import { RefundStatusBadge } from "./RefundStatusBadge";
import { BillingEmptyState } from "../shared/BillingEmptyState";
export function RefundList({ refunds }: { refunds: Refund[] }) { return refunds.length ? <div className="space-y-3">{refunds.map((refund) => <div key={refund.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-(--border) bg-(--surface) p-4"><div><p className="font-semibold">{refund.invoice_number} · {refund.patient_name}</p><p className="text-sm text-(--muted-foreground)">{refund.reason}</p></div><div className="flex items-center gap-3"><strong>{formatCurrency(refund.amount)}</strong><RefundStatusBadge status={refund.status} /></div></div>)}</div> : <BillingEmptyState title="No refunds" />; }
