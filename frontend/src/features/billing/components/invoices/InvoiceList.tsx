import type { Invoice } from "../../types/invoice.types";
import { InvoiceCard } from "./InvoiceCard";
import { BillingEmptyState } from "../shared/BillingEmptyState";
export function InvoiceList({ invoices }: { invoices: Invoice[] }) { return invoices.length ? <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{invoices.map((invoice) => <InvoiceCard key={invoice.id} invoice={invoice} />)}</div> : <BillingEmptyState title="No invoices" description="Invoices will appear here when they are created." />; }
