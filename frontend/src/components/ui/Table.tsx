import type { ReactNode } from "react";

export interface TableColumn<T> {
  key: string;
  header: ReactNode;
  render: (row: T) => ReactNode;
  className?: string;
  headerClassName?: string;
}

export interface TableProps<T> {
  columns: readonly TableColumn<T>[];
  rows: readonly T[];
  getRowKey: (row: T, index: number) => string | number;
  emptyState?: ReactNode;
  caption?: string;
  className?: string;
}

export function Table<T>({ columns, rows, getRowKey, emptyState = "No records found.", caption, className = "" }: TableProps<T>) {
  return (
    <div className={`w-full overflow-x-auto rounded-xl border border-[var(--hms-border)] ${className}`}>
      <table className="w-full border-collapse text-left text-sm">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead className="bg-[var(--hms-surface-muted)] text-xs uppercase tracking-wide text-[var(--hms-text-muted)]">
          <tr>{columns.map((column) => <th key={column.key} scope="col" className={`whitespace-nowrap px-4 py-3 font-semibold ${column.headerClassName ?? ""}`}>{column.header}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-[var(--hms-border)]">
          {rows.length ? rows.map((row, index) => (
            <tr key={getRowKey(row, index)} className="text-[var(--hms-text)] hover:bg-[var(--hms-surface-muted)]/50">
              {columns.map((column) => <td key={column.key} className={`px-4 py-3 align-middle ${column.className ?? ""}`}>{column.render(row)}</td>)}
            </tr>
          )) : <tr><td colSpan={columns.length} className="px-4 py-10 text-center text-[var(--hms-text-muted)]">{emptyState}</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
