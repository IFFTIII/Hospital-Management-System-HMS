"use client";
import { useRefunds } from "../../hooks/useRefunds";
import { RefundList } from "./RefundList";
import { BillingLoadingState } from "../shared/BillingLoadingState";
import { BillingErrorState } from "../shared/BillingErrorState";
export function RefundPage() { const {data,loading,error}=useRefunds(); return <div className="space-y-5"><header><h1 className="text-2xl font-bold">Refunds</h1><p className="text-sm text-(--muted-foreground)">Review refund requests and their status.</p></header>{loading?<BillingLoadingState/>:error?<BillingErrorState message={error}/>:<RefundList refunds={data}/>}</div>; }
