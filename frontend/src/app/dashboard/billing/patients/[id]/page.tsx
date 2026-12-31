"use client";
import { useParams } from "next/navigation";
import { usePatientBilling } from "@/features/billing/hooks/usePatientBilling";
import { PatientBillingProfile } from "@/features/billing/components/patient-billing/PatientBillingProfile";
import { BillingLoadingState } from "@/features/billing/components/shared/BillingLoadingState";
import { BillingErrorState } from "@/features/billing/components/shared/BillingErrorState";
export default function PatientBillingPage() { const {id}=useParams<{id:string}>(); const {data,loading,error}=usePatientBilling(id); if(loading)return <BillingLoadingState/>;if(error)return <BillingErrorState message={error}/>;return data?<PatientBillingProfile data={data}/>:null; }
