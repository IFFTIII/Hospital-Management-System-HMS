"use client";
import { useState } from "react";
import { useAccounts } from "../../hooks/useAccounting";
import { accountingService } from "../../services/accountingService";
import { AccountList } from "./AccountList";
import { AccountForm } from "./AccountForm";
import { AccountDetails } from "./AccountDetails";
import { AccountingErrorState, AccountingLoadingState } from "../shared/AccountingStates";
import type { Account } from "../../types/accounting.types";
export function ChartOfAccounts() {
  const { data, loading, error, reload } = useAccounts();
  const [selected, setSelected] = useState<Account | null>(null);
  const [creating, setCreating] = useState(false);
  async function create(payload: Partial<Account>) { await accountingService.createAccount(payload); setCreating(false); await reload(); }
  return <div className="space-y-5"><header className="flex flex-wrap items-center justify-between gap-3"><div><h1 className="text-2xl font-bold">Chart of Accounts</h1><p className="text-sm text-(--muted-foreground)">Organize the hospital's financial accounts.</p></div><button onClick={()=>setCreating(!creating)} className="rounded-lg bg-(--primary) px-4 py-2 text-sm font-semibold text-white">{creating ? "Close" : "Add account"}</button></header>{creating && <AccountForm onSubmit={create} />}{loading && <AccountingLoadingState />}{error && <AccountingErrorState message={error} />}{data && <AccountList accounts={data} onSelect={setSelected} />}{selected && <AccountDetails account={selected} />}</div>;
}
