import type { RefundStatus } from "../../types/refund.types";
export function RefundStatusBadge({ status }: { status: RefundStatus }) { return <span className="inline-flex rounded-full bg-slate-500/10 px-2.5 py-1 text-xs font-semibold capitalize text-(--foreground)">{status}</span>; }
