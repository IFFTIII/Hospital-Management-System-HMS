"use client";

import { printDocument } from "../../utils/print.utils";

export function TokenPrintActions({ disabled = false, onReprint }: { disabled?: boolean; onReprint: () => void }) {
  return <div className="flex flex-wrap gap-2">
    <button disabled={disabled} onClick={printDocument} className="rounded-xl bg-burgundy-700 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50">Print token</button>
    <button disabled={disabled} onClick={onReprint} className="rounded-xl border border-(--border) px-4 py-2.5 text-sm font-semibold disabled:opacity-50">Record reprint</button>
  </div>;
}
