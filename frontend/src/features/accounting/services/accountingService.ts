
import { apiRequest } from "@/lib/api/api-client";

import type {
  Account,
  AccountingDashboardSummary,
  AccountingPeriod,
  BankTransaction,
  CashBankAccount,
  DateRange,
  JournalEntry,
  LedgerRow,
  Reconciliation,
  TrialBalanceRow,
  FinancialStatementRow,
} from "../types/accounting.types";

// Endpoint paths are proposed integration contracts.
// Align them with Django URLs before enabling against the live backend.

const base = "accounting/";

/**
 * Converts query parameters into a URL query string.
 * Accepts existing DateRange properties without requiring
 * a specific property naming convention.
 */
function query(params?: object): string {
  const search = new URLSearchParams();

  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (
      value !== undefined &&
      value !== null &&
      value !== ""
    ) {
      search.set(key, String(value));
    }
  });

  const suffix = search.toString();

  return suffix ? `?${suffix}` : "";
}

export const accountingService = {
  // Dashboard
  dashboard: () =>
    apiRequest<AccountingDashboardSummary>(
      `${base}dashboard/`
    ),

  // Chart of Accounts
  accounts: () =>
    apiRequest<Account[]>(
      `${base}accounts/`
    ),

  createAccount: (payload: Partial<Account>) =>
    apiRequest<Account>(
      `${base}accounts/`,
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    ),

  updateAccount: (
    id: string,
    payload: Partial<Account>
  ) =>
    apiRequest<Account>(
      `${base}accounts/${id}/`,
      {
        method: "PATCH",
        body: JSON.stringify(payload),
      }
    ),

  // Journal Entries
  journals: () =>
    apiRequest<JournalEntry[]>(
      `${base}journals/`
    ),

  journal: (id: string) =>
    apiRequest<JournalEntry>(
      `${base}journals/${id}/`
    ),

  createJournal: (payload: Partial<JournalEntry>) =>
    apiRequest<JournalEntry>(
      `${base}journals/`,
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    ),

  postJournal: (id: string) =>
    apiRequest<JournalEntry>(
      `${base}journals/${id}/post/`,
      {
        method: "POST",
        body: JSON.stringify({}),
      }
    ),

  // General Ledger
  ledger: (
    accountId: string,
    range?: DateRange
  ) =>
    apiRequest<LedgerRow[]>(
      `${base}ledger/${query({
        account_id: accountId,
        ...range,
      })}`
    ),

  // Cash and Bank
  cashBankAccounts: () =>
    apiRequest<CashBankAccount[]>(
      `${base}cash-bank/accounts/`
    ),

  bankTransactions: (accountId?: string) =>
    apiRequest<BankTransaction[]>(
      `${base}cash-bank/transactions/${query({
        account_id: accountId,
      })}`
    ),

  // Reconciliation
  reconciliations: () =>
    apiRequest<Reconciliation[]>(
      `${base}reconciliations/`
    ),

  createReconciliation: (
    payload: Partial<Reconciliation>
  ) =>
    apiRequest<Reconciliation>(
      `${base}reconciliations/`,
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    ),

  // Accounting Periods
  periods: () =>
    apiRequest<AccountingPeriod[]>(
      `${base}periods/`
    ),

  // Financial Reports
  trialBalance: (range?: DateRange) =>
    apiRequest<TrialBalanceRow[]>(
      `${base}reports/trial-balance/${query(range)}`
    ),

  balanceSheet: (date?: string) =>
    apiRequest<FinancialStatementRow[]>(
      `${base}reports/balance-sheet/${query({
        as_of: date,
      })}`
    ),

  incomeStatement: (range?: DateRange) =>
    apiRequest<FinancialStatementRow[]>(
      `${base}reports/income-statement/${query(range)}`
    ),

  cashFlow: (range?: DateRange) =>
    apiRequest<FinancialStatementRow[]>(
      `${base}reports/cash-flow/${query(range)}`
    ),
};
