"use client";
import { useState } from "react";
import type { Account, JournalEntry, JournalLine } from "../../types/accounting.types";
import { getJournalTotals } from "../../utils/accounting.utils";
import { JournalEntryLines } from "./JournalEntryLines";
export function JournalForm({ accounts, onSubmit }: { accounts: Account[]; onSubmit: (payload: Partial<JournalEntry>)=>Promise<void> }) {
  const [date,setDate]=useState(new Date().toISOString().slice(0,10));
  const [description,setDescription]=useState("");
  const [reference,setReference]=useState("");
  const [lines,setLines]=useState<JournalLine[]>([{account_id:"",debit:0,credit:0},{account_id:"",debit:0,credit:0}]);
  const [busy,setBusy]=useState(false);
  const totals=getJournalTotals(lines);
  const balanced=lines.length>=2 && totals.debit>0 && Math.abs(totals.debit-totals.credit)<0.005;
  async function submit(e:React.FormEvent){e.preventDefault();if(!balanced)return;setBusy(true);try{await onSubmit({entry_date:date,description,reference,lines});}finally{setBusy(false);}}
  return <form onSubmit={submit} className="space-y-4"><div className="grid gap-3 sm:grid-cols-3"><label className="text-sm">Entry date<input required type="date" value={date} onChange={e=>setDate(e.target.value)} className="mt-1 w-full rounded-lg border border-(--border) bg-transparent p-3" /></label><label className="text-sm sm:col-span-2">Description<input required value={description} onChange={e=>setDescription(e.target.value)} className="mt-1 w-full rounded-lg border border-(--border) bg-transparent p-3" /></label></div><label className="block text-sm">Reference<input value={reference} onChange={e=>setReference(e.target.value)} className="mt-1 w-full rounded-lg border border-(--border) bg-transparent p-3" /></label><JournalEntryLines lines={lines} onChange={setLines} accounts={accounts} /><p className={`text-sm font-semibold ${balanced?"text-emerald-600":"text-amber-700"}`}>{balanced?"Debits and credits are balanced.":"Journal must have at least two lines and equal debit and credit totals."}</p><button disabled={!balanced||busy} className="rounded-lg bg-(--primary) px-4 py-2 font-semibold text-white disabled:opacity-50">{busy?"Saving…":"Save draft"}</button></form>;
}
