import type { QueueEntry } from "../types/queue.types";

export function sortQueue(entries: QueueEntry[]): QueueEntry[] {
  const order = { waiting: 0, called: 1, in_consultation: 2, completed: 3, skipped: 4 };
  return [...entries].sort((a, b) => order[a.status] - order[b.status]);
}
