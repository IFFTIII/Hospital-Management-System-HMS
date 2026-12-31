"use client";
import { usePayments } from "../../hooks/usePayments";
import { PaymentList } from "./PaymentList";
import { BillingLoadingState } from "../shared/BillingLoadingState";
import { BillingErrorState } from "../shared/BillingErrorState";
export function PaymentPage() { const {data,loading,error}=usePayments(); return <div className="space-y-5"><header><h1 className="text-2xl font-bold">Payments</h1><p className="text-sm text-(--muted-foreground)">Recorded patient payments.</p></header>{loading?<BillingLoadingState/>:error?<BillingErrorState message={error}/>:<PaymentList payments={data}/>}</div>; }
