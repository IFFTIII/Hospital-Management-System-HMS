import type { Account } from "../../types/accounting.types";
export function AccountCard({ account, onSelect }: { account: Account; onSelect?: (account: Account) => void }) {
  return <button type="button" onClick={() => onSelect?.(account)} className="w-full rounded-xl border border-(--border) bg-(--surface) p-4 text-left hover:border-(--primary)"><div className="flex justify-between gap-3"><span className="font-semibold text-(--foreground)">{account.name}</span><span className="text-xs text-(--muted-foreground)">{account.code}</span></div><p className="mt-2 text-xs capitalize text-(--muted-foreground)">{account.account_type} · {account.is_active ? "Active" : "Inactive"}</p></button>;
}
