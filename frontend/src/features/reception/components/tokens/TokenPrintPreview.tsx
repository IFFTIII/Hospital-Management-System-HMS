"use client";

import type { ConsultationToken } from "../../types/token.types";
import { ConsultationTokenPrint } from "../printing/ConsultationTokenPrint";

export function TokenPrintPreview({ token }: { token: ConsultationToken }) {
  return <div className="rounded-2xl border border-(--border) bg-(--surface-secondary) p-4">
    <div className="mb-3 flex items-center justify-between"><h3 className="font-semibold">Print preview</h3><span className="text-xs text-(--muted)">Small consultation ticket</span></div>
    <ConsultationTokenPrint token={token} />
  </div>;
}
