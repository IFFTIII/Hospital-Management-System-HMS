"use client";

import { useState } from "react";
import { checkInService } from "../../services/checkInService";
import { CheckInSearch } from "./CheckInSearch";
import { CheckInConfirmation } from "./CheckInConfirmation";
import type { QueueEntry } from "../../types/queue.types";

export function PatientCheckIn() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<QueueEntry[]>([]);
  const [selected, setSelected] = useState<QueueEntry | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function search() {
    setMessage(null);
    try { setResults(await checkInService.search(query)); }
    catch (err) { setMessage(err instanceof Error ? err.message : "Search failed."); }
  }
  async function confirm() {
    if (!selected) return;
    setBusy(true);
    try { await checkInService.checkIn(selected.appointment_id); setMessage("Patient checked in successfully."); setSelected(null); await search(); }
    catch (err) { setMessage(err instanceof Error ? err.message : "Check-in failed."); }
    finally { setBusy(false); }
  }

  return <main className="mx-auto max-w-4xl space-y-5 p-4 sm:p-6">
    <header><h1 className="text-2xl font-bold">Patient check-in</h1><p className="text-sm text-(--muted)">Find the patient's appointment and confirm arrival.</p></header>
    <CheckInSearch value={query} onChange={setQuery} onSearch={() => void search()} />
    {message && <p role="status" className="text-sm text-(--muted)">{message}</p>}
    <div className="space-y-2">{results.map((item) => <button key={item.id} onClick={() => setSelected(item)} className="w-full rounded-xl border border-(--border) bg-(--surface) p-4 text-left">
      <span className="font-semibold">{item.patient_name}</span><span className="block text-sm text-(--muted)">{item.mrn} · Token {item.token_number} · {item.doctor_name}</span>
    </button>)}</div>
    {selected && <CheckInConfirmation patientName={selected.patient_name} onConfirm={() => void confirm()} isLoading={busy} />}
  </main>;
}
