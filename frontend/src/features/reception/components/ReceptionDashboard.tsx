"use client";

import { useReceptionDashboard } from "../hooks/useReceptionDashboard";
import { ReceptionStats } from "./ReceptionStats";
import { ReceptionQuickActions } from "./ReceptionQuickActions";

export function ReceptionDashboard() {
  const { summary, error } = useReceptionDashboard();
  return <main className="mx-auto w-full max-w-7xl space-y-7 p-4 sm:p-6">
    <header><p className="text-sm text-(--muted)">Staff workspace</p><h1 className="text-2xl font-bold text-(--foreground)">Reception</h1>
      <p className="mt-1 text-sm text-(--muted)">Appointments, check-in, waiting queue and consultation tokens.</p></header>
    {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
    <ReceptionStats summary={summary} />
    <section className="space-y-3"><h2 className="text-lg font-semibold">Quick actions</h2><ReceptionQuickActions /></section>
  </main>;
}
