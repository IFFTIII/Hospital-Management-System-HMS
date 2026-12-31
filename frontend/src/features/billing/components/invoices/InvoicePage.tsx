"use client";
import { useInvoices } from "../../hooks/useInvoices";
import { InvoiceList } from "./InvoiceList";
import { BillingLoadingState } from "../shared/BillingLoadingState";
import { BillingErrorState } from "../shared/BillingErrorState";
export function InvoicePage() { const {data,loading,error}=useInvoices(); return <div className="space-y-5"><header><h1 className="text-2xl font-bold">Invoices</h1><p className="text-sm text-(--muted-foreground)">Consultation and laboratory invoices.</p></header>{loading?<BillingLoadingState/>:error?<BillingErrorState message={error}/>:<InvoiceList invoices={data}/>}</div>; }
