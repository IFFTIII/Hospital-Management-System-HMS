import type { Account } from "../../types/accounting.types";
import { AccountCard } from "./AccountCard";
export function AccountList({ accounts, onSelect }: { accounts: Account[]; onSelect?: (account: Account) => void }) {
  if (!accounts.length) return <p className="rounded-xl border border-dashed border-(--border) p-6 text-center text-sm text-(--muted-foreground)">No accounts available.</p>;
  return <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{accounts.map((account) => <AccountCard key={account.id} account={account} onSelect={onSelect} />)}</div>;
}
