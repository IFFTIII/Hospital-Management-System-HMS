"use client";
import { useState } from "react";
import { accountingService } from "../../services/accountingService";
import { useAccounts } from "../../hooks/useAccounting";
import type { LedgerRow } from "../../types/accounting.types";
import { LedgerFilters } from "./LedgerFilters";
import { LedgerTable } from "./LedgerTable";
export function GeneralLedger() {
 const {data:accounts=[]}=useAccounts(); const [accountId,setAccountId]=useState(""); const [startDate,setStartDate]=useState(""); const [endDate,setEndDate]=useState(""); const [rows,setRows]=useState<LedgerRow[]>([]); const [error,setError]=useState("");
 async function load(){if(!accountId)return;try{setError("");setRows(await accountingService.ledger(accountId,{start_date:startDate||undefined,end_date:endDate||undefined}));}catch(e){setError(e instanceof Error?e.message:"Unable to load ledger.");}}
 return <div className="space-y-5"><h1 className="text-2xl font-bold">General Ledger</h1><LedgerFilters accounts={accounts} accountId={accountId} onAccountChange={setAccountId} startDate={startDate} endDate={endDate} onStartDateChange={setStartDate} onEndDateChange={setEndDate}/><button onClick={()=>void load()} className="rounded-lg bg-(--primary) px-4 py-2 text-sm font-semibold text-white">Apply filters</button>{error&&<p role="alert" className="text-sm text-red-600">{error}</p>}<LedgerTable rows={rows}/></div>;
}
