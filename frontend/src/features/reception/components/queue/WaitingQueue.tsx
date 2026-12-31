"use client";

import { useWaitingQueue } from "../../hooks/useWaitingQueue";
import { QueueList } from "./QueueList";

export function WaitingQueue() {
  const { queue, isLoading, error, refresh } = useWaitingQueue();
  return <main className="mx-auto max-w-6xl space-y-5 p-4 sm:p-6">
    <header className="flex items-center justify-between gap-3"><div><h1 className="text-2xl font-bold">Waiting queue</h1><p className="text-sm text-(--muted)">Patients checked in for consultation.</p></div>
      <button onClick={() => void refresh()} className="rounded-xl border border-(--border) px-4 py-2 text-sm">Refresh</button></header>
    {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
    <QueueList entries={queue} isLoading={isLoading} />
  </main>;
}
