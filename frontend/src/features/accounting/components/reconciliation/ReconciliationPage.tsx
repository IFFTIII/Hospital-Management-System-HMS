"use client";
import { useReconciliations,useAccounts } from "../../hooks/useAccounting";
import { accountingService } from "../../services/accountingService";
import { ReconciliationForm } from "./ReconciliationForm";
import { ReconciliationSummary } from "./ReconciliationSummary";
export function ReconciliationPage() {
 const {data:accounts=[]}=useAccounts();const {data:items=[],loading,error,reload}=useReconciliations();
 async function create(payload:Parameters<typeof accountingService.createReconciliation>[0]){await accountingService.createReconciliation(payload);await reload();}
 return <div className="space-y-5"><h1 className="text-2xl font-bold">Reconciliation</h1><ReconciliationForm accounts={accounts.map(a=>({id:a.id,name:a.name}))} onSubmit={create}/>{loading&&<p>Loading reconciliations…</p>}{error&&<p role="alert" className="text-sm text-red-600">{error}</p>}<div className="grid gap-3 lg:grid-cols-2">{items.map(item=><ReconciliationSummary key={item.id} item={item}/>)}</div></div>;
}
