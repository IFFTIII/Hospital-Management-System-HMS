import type { PatientBillingData } from "../../types/billing.types";
import { InvoiceList } from "../invoices/InvoiceList";
export function PatientBillingHistory({ data }: { data: PatientBillingData }) { return <section className="space-y-3"><h2 className="text-lg font-semibold">Invoice history</h2><InvoiceList invoices={data.invoices}/></section>; }
