export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
}

export function Pagination({ page, totalPages, onPageChange, siblingCount = 1 }: PaginationProps) {
  if (totalPages <= 1) return null;
  const start = Math.max(1, page - siblingCount);
  const end = Math.min(totalPages, page + siblingCount);
  const pages = Array.from({ length: end - start + 1 }, (_, index) => start + index);
  const buttonClass = "min-w-9 rounded-lg border border-[var(--hms-border)] px-3 py-2 text-sm text-[var(--hms-text)] disabled:opacity-40";
  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center justify-center gap-1.5">
      <button type="button" className={buttonClass} disabled={page <= 1} onClick={() => onPageChange(page - 1)}>Previous</button>
      {start > 1 && <><button type="button" className={buttonClass} onClick={() => onPageChange(1)}>1</button>{start > 2 && <span className="px-1 text-[var(--hms-text-muted)]">…</span>}</>}
      {pages.map((value) => <button key={value} type="button" aria-current={value === page ? "page" : undefined} className={`${buttonClass} ${value === page ? "border-[var(--hms-primary)] bg-[var(--hms-primary)] text-white" : ""}`} onClick={() => onPageChange(value)}>{value}</button>)}
      {end < totalPages && <>{end < totalPages - 1 && <span className="px-1 text-[var(--hms-text-muted)]">…</span>}<button type="button" className={buttonClass} onClick={() => onPageChange(totalPages)}>{totalPages}</button></>}
      <button type="button" className={buttonClass} disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>Next</button>
    </nav>
  );
}
