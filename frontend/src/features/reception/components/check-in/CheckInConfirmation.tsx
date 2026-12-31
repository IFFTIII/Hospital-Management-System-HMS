export function CheckInConfirmation({ patientName, onConfirm, isLoading = false }: {
  patientName: string; onConfirm: () => void; isLoading?: boolean;
}) {
  return <div className="rounded-xl border border-(--border) bg-(--surface) p-4">
    <p className="font-medium">{patientName}</p><p className="mt-1 text-sm text-(--muted)">Confirm that this patient has arrived for the appointment.</p>
    <button disabled={isLoading} onClick={onConfirm} className="mt-4 rounded-xl bg-burgundy-700 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">{isLoading ? "Checking in…" : "Confirm check-in"}</button>
  </div>;
}
