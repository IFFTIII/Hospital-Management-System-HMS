"use client";

export function TokenReprintDialog({ open, isLoading = false, onCancel, onConfirm }: {
  open: boolean; isLoading?: boolean; onCancel: () => void; onConfirm: () => void;
}) {
  if (!open) return null;
  return <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" role="presentation">
    <section role="dialog" aria-modal="true" aria-labelledby="reprint-title" className="w-full max-w-md rounded-2xl bg-(--surface) p-6 shadow-xl">
      <h2 id="reprint-title" className="text-lg font-bold">Confirm token reprint</h2>
      <p className="mt-2 text-sm text-(--muted)">This will record a duplicate print of the existing token. It will not create a new token or payment.</p>
      <div className="mt-5 flex justify-end gap-2"><button onClick={onCancel} className="rounded-lg border border-(--border) px-4 py-2 text-sm">Cancel</button><button disabled={isLoading} onClick={onConfirm} className="rounded-lg bg-burgundy-700 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">{isLoading ? "Recording…" : "Confirm reprint"}</button></div>
    </section>
  </div>;
}
