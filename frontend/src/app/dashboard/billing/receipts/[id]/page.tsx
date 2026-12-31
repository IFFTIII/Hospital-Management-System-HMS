"use client";
import { useEffect,useState } from "react";
import { useParams } from "next/navigation";
import { receiptService } from "@/features/billing/services/receiptService";
import type { Receipt } from "@/features/billing/types/receipt.types";
import { ReceiptPreview } from "@/features/billing/components/receipts/ReceiptPreview";
import { ReceiptPrintButton } from "@/features/billing/components/receipts/ReceiptPrintButton";
import { BillingLoadingState } from "@/features/billing/components/shared/BillingLoadingState";
import { BillingErrorState } from "@/features/billing/components/shared/BillingErrorState";
export default function ReceiptPage() { const {id}=useParams<{id:string}>();const [data,setData]=useState<Receipt|null>(null);const [loading,setLoading]=useState(true);const [error,setError]=useState<string|null>(null);useEffect(()=>{let active=true;receiptService.get(id).then(v=>{if(active)setData(v)}).catch(e=>{if(active)setError(e instanceof Error?e.message:"Unable to load receipt.")}).finally(()=>{if(active)setLoading(false)});return()=>{active=false}},[id]);if(loading)return <BillingLoadingState/>;if(error)return <BillingErrorState message={error}/>;return data?<div className="space-y-4"><ReceiptPreview receipt={data}/><div className="text-center"><ReceiptPrintButton/></div></div>:null; }
