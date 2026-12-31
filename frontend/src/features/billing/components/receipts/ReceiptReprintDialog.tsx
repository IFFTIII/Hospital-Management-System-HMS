"use client";
import { useState } from "react";
export function ReceiptReprintDialog({ open, onClose, onConfirm }: { open: boolean; onClose: () => void; onConfirm: (reason: string) => Promise<void> }) {
  const [reason, setReason] = useState(""); const [busy, setBusy] = useState(false); const [error, setError] = useState("");
  if (!open) return null;
  async function confirm() { if (!reason.trim()) { setError("Enter a reason for reprinting."); return; } setBusy(true); setError(""); try { await onConfirm(reason.trim()); onClose(); } catch (e) { setError(e instanceof Error ? e.message : "Unable to record reprint."); } finally { setBusy(false); } }
  return <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4"><div className="w-full max-w-md rounded-2xl bg-(--surface) p-5"><h2 className="font-semibold">Record receipt reprint</h2><label className="mt-3 block text-sm">Reason<textarea value={reason} onChange={(e) => setReason(e.target.value)} className="mt-1 w-full rounded-xl border border-(--border) bg-transparent p-3" rows={3} /></label>{error && <p className="mt-2 text-sm text-red-600">{error}</p>}<div className="mt-4 flex justify-end gap-2"><button onClick={onClose} className="rounded-lg border px-3 py-2 text-sm">Cancel</button><button disabled={busy} onClick={confirm} className="rounded-lg bg-burgundy-700 px-3 py-2 text-sm text-white">{busy ? "Saving…" : "Confirm reprint"}</button></div></div></div>;
}
