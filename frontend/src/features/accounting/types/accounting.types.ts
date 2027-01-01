export type AccountType = "asset" | "liability" | "equity" | "income" | "expense";
export type AccountStatus = "active" | "inactive";
export type JournalStatus = "draft" | "posted" | "reversed";
export type NormalBalance = "debit" | "credit";

export interface Account {
  id: string;
  code: string;
  name: string;
  account_type: AccountType;
  parent_id?: string | null;
  parent_name?: string | null;
  normal_balance: NormalBalance;
  is_active: boolean;
  description?: string;
}

export interface JournalLine {
  id?: string;
  account_id: string;
  account_code?: string;
  account_name?: string;
  description?: string;
  debit: number;
  credit: number;
}

export interface JournalEntry {
  id: string;
  entry_number: string;
  entry_date: string;
  description: string;
  reference?: string | null;
  status: JournalStatus;
  lines: JournalLine[];
  total_debit: number;
  total_credit: number;
  created_at?: string;
}

export interface CashBankAccount {
  id: string;
  name: string;
  account_type: "cash" | "bank";
  account_number?: string;
  bank_name?: string;
  currency: string;
  current_balance: number;
  is_active: boolean;
}

export interface BankTransaction {
  id: string;
  transaction_date: string;
  description: string;
  reference?: string;
  amount: number;
  direction: "credit" | "debit";
  is_reconciled: boolean;
}

export interface AccountingPeriod {
  id: string;
  name: string;
  start_date: string;
  end_date: string;
  status: "open" | "closed";
}

export interface Reconciliation {
  id: string;
  account_id: string;
  account_name?: string;
  statement_date: string;
  statement_balance: number;
  book_balance: number;
  difference: number;
  status: "draft" | "completed";
}

export interface LedgerRow {
  id: string;
  date: string;
  journal_number: string;
  description: string;
  debit: number;
  credit: number;
  running_balance: number;
}

export interface AccountingDashboardSummary {
  total_assets: number;
  total_liabilities: number;
  total_income: number;
  total_expenses: number;
  cash_balance: number;
  bank_balance: number;
  unposted_journals: number;
  open_periods: number;
}

export interface TrialBalanceRow {
  account_code: string;
  account_name: string;
  debit_balance: number;
  credit_balance: number;
}

export interface FinancialStatementRow {
  label: string;
  amount: number;
  children?: FinancialStatementRow[];
}

export interface DateRange {
  start_date?: string;
  end_date?: string;
}
