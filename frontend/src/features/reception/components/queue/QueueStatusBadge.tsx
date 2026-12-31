import type { QueueStatus } from "../../types/queue.types";

export function QueueStatusBadge({ status }: { status: QueueStatus }) {
  return <span className="rounded-full border border-(--border) bg-(--surface-secondary) px-2.5 py-1 text-xs capitalize">{status.replaceAll("_", " ")}</span>;
}
