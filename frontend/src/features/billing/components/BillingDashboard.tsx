"use client";
import { useBillingDashboard } from "../hooks/useBillingDashboard";
import { BillingStats } from "./BillingStats";
import { BillingQuickActions } from "./BillingQuickActions";
import { BillingLoadingState } from "./shared/BillingLoadingState";
import { BillingErrorState } from "./shared/BillingErrorState";
export function BillingDashboard() { const {data,loading,error}=useBillingDashboard(); return <div className="space-y-6"><header><p className="text-sm font-medium text-burgundy-600">Finance workspace</p><h1 className="mt-1 text-2xl font-bold text-(--foreground)">Billing & Payments</h1><p className="mt-1 text-sm text-(--muted-foreground)">Manage invoices, collections, receipts and refunds.</p></header>{loading?<BillingLoadingState/>:error?<BillingErrorState message={error}/>:data&&<BillingStats summary={data}/>}<section className="space-y-3"><h2 className="text-lg font-semibold">Quick access</h2><BillingQuickActions/></section></div>; }
