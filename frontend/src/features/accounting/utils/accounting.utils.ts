import type { AccountType, JournalLine } from "../types/accounting.types";

export function formatAccountingCurrency(value: number, currency = "PKR") {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0);
}

export function getAccountTypeLabel(type: AccountType) {
  return type.charAt(0).toUpperCase() + type.slice(1);
}

export function getJournalTotals(lines: JournalLine[]) {
  return lines.reduce(
    (totals, line) => ({
      debit: totals.debit + (Number(line.debit) || 0),
      credit: totals.credit + (Number(line.credit) || 0),
    }),
    { debit: 0, credit: 0 },
  );
}

export function isJournalBalanced(lines: JournalLine[]) {
  const totals = getJournalTotals(lines);
  return lines.length >= 2 &&
    totals.debit > 0 &&
    Math.abs(totals.debit - totals.credit) < 0.005;
}
