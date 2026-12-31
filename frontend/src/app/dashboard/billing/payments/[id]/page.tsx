"use client";
import { useEffect,useState } from "react";
import { useParams } from "next/navigation";
import { paymentService } from "@/features/billing/services/paymentService";
import type { Payment } from "@/features/billing/types/payment.types";
import { PaymentDetails } from "@/features/billing/components/payments/PaymentDetails";
import { BillingLoadingState } from "@/features/billing/components/shared/BillingLoadingState";
import { BillingErrorState } from "@/features/billing/components/shared/BillingErrorState";
export default function PaymentDetailPage() { const {id}=useParams<{id:string}>(); const [data,setData]=useState<Payment|null>(null); const [loading,setLoading]=useState(true); const [error,setError]=useState<string|null>(null); useEffect(()=>{let active=true;paymentService.get(id).then(v=>{if(active)setData(v)}).catch(e=>{if(active)setError(e instanceof Error?e.message:"Unable to load payment.")}).finally(()=>{if(active)setLoading(false)});return()=>{active=false}},[id]);if(loading)return <BillingLoadingState/>;if(error)return <BillingErrorState message={error}/>;return data?<PaymentDetails payment={data}/>:null; }
