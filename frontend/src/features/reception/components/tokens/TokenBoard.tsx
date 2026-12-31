"use client";

import { useState } from "react";
import { useTokens } from "../../hooks/useTokens";
import { TokenDetails } from "./TokenDetails";
import { TokenPrintPreview } from "./TokenPrintPreview";
import { TokenPrintActions } from "./TokenPrintActions";
import { TokenReprintDialog } from "./TokenReprintDialog";
import { tokenService } from "../../services/tokenService";

export function TokenBoard() {
  const { tokens, isLoading, error, refresh } = useTokens();
  const [selectedId, setSelectedId] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const selected = tokens.find((item) => item.id === selectedId) ?? tokens[0];

  async function recordReprint() {
    if (!selected) return;
    setConfirming(true);
    try {
      await tokenService.reprint(selected.id);
      setMessage("Reprint activity recorded.");
      setDialogOpen(false);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Unable to record reprint.");
    } finally {
      setConfirming(false);
      await refresh();
    }
  }

  return <main className="mx-auto max-w-6xl space-y-5 p-4 sm:p-6">
    <header><h1 className="text-2xl font-bold">Consultation tokens</h1><p className="text-sm text-(--muted)">View issued tokens and print authorized duplicates.</p></header>
    {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
    {message && <p role="status" className="text-sm text-(--muted)">{message}</p>}
    {isLoading ? <p className="text-sm text-(--muted)">Loading tokens…</p> : !tokens.length ? <p className="rounded-xl border border-dashed border-(--border) p-8 text-center text-sm text-(--muted)">No consultation tokens have been issued.</p> :
      <div className="grid gap-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="space-y-2">{tokens.map((token) => <button key={token.id} onClick={() => setSelectedId(token.id)} className={`w-full rounded-xl border p-4 text-left ${selected?.id === token.id ? "border-burgundy-500 bg-burgundy-500/10" : "border-(--border) bg-(--surface)"}`}>
          <span className="font-bold">{token.token_number}</span><span className="block text-sm">{token.patient_name}</span><span className="text-xs text-(--muted)">{token.mrn} · {token.payment_status}</span>
        </button>)}</div>
        {selected && <div className="space-y-4"><section className="rounded-xl border border-(--border) bg-(--surface) p-4"><TokenDetails token={selected} /></section>
          {selected.payment_status === "paid" ? <><TokenPrintPreview token={selected} /><TokenPrintActions onReprint={() => setDialogOpen(true)} /></> : <p className="text-sm text-amber-700">Payment is pending. This token is not eligible for printing.</p>}
        </div>}
      </div>}
    <TokenReprintDialog open={dialogOpen} isLoading={confirming}
      onCancel={() => setDialogOpen(false)} onConfirm={() => void recordReprint()} />
  </main>;
}
