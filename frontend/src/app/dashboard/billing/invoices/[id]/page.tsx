"use client";
import { useParams } from "next/navigation";
import { useInvoiceDetails } from "@/features/billing/hooks/useInvoiceDetails";
import { InvoiceDetails } from "@/features/billing/components/invoices/InvoiceDetails";
import { BillingLoadingState } from "@/features/billing/components/shared/BillingLoadingState";
import { BillingErrorState } from "@/features/billing/components/shared/BillingErrorState";
export default function InvoiceDetailPage() { const params=useParams<{id:string}>(); const {data,loading,error}=useInvoiceDetails(params.id); if(loading)return <BillingLoadingState/>; if(error)return <BillingErrorState message={error}/>; return data?<InvoiceDetails invoice={data}/>:null; }
