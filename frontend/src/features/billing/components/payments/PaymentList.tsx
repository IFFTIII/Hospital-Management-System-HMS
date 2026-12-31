import type { Payment } from "../../types/payment.types";
import { PaymentCard } from "./PaymentCard";
import { BillingEmptyState } from "../shared/BillingEmptyState";
export function PaymentList({ payments }: { payments: Payment[] }) { return payments.length ? <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{payments.map((payment) => <PaymentCard key={payment.id} payment={payment} />)}</div> : <BillingEmptyState title="No payments" description="Collected payments will appear here." />; }
