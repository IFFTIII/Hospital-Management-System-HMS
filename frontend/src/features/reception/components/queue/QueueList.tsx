import type { QueueEntry } from "../../types/queue.types";
import { sortQueue } from "../../utils/queue.utils";
import { QueuePatientCard } from "./QueuePatientCard";

export function QueueList({ entries, isLoading = false }: { entries: QueueEntry[]; isLoading?: boolean }) {
  if (isLoading) return <p className="py-8 text-sm text-(--muted)">Loading waiting queue…</p>;
  const sorted = sortQueue(entries);
  if (!sorted.length) return <p className="rounded-xl border border-dashed border-(--border) p-8 text-center text-sm text-(--muted)">No queue entries available.</p>;
  return <div className="space-y-3">{sorted.map((entry) => <QueuePatientCard key={entry.id} entry={entry} />)}</div>;
}
