
"use client";

export type AdministrationAuditEvent = {
  id: number | string;
  actor_email?: string | null;
  action: string;
  object_type?: string | null;
  object_id?: string | null;
  description?: string | null;
  created_at: string;
};

type AuditLogTableProps = {
  events: AdministrationAuditEvent[];
  loading?: boolean;
  error?: string | null;
};

function formatDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Invalid date";

  return date.toLocaleString();
}

function getActionStyle(action: string) {
  const normalized = action.toLowerCase();

  if (normalized.includes("delete") || normalized.includes("deactivate")) {
    return "bg-red-500/10 text-red-600 dark:text-red-400";
  }

  if (normalized.includes("create") || normalized.includes("add")) {
    return "bg-sage-500/15 text-sage-700 dark:text-sage-400";
  }

  if (normalized.includes("update") || normalized.includes("edit")) {
    return "bg-burgundy-700/10 text-burgundy-700 dark:bg-burgundy-400/10 dark:text-burgundy-400";
  }

  return "bg-(--background) text-(--foreground)";
}

export function AuditLogTable({
  events,
  loading = false,
  error = null,
}: AuditLogTableProps) {
  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold text-(--foreground)">
          Audit logs
        </h2>
        <p className="mt-1 text-sm text-(--muted-foreground)">
          Review recorded administrative activity and account changes.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-600 dark:text-red-400"
        >
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl border border-(--border) bg-(--card) p-10 text-center text-sm text-(--muted-foreground)">
          Loading audit logs...
        </div>
      ) : events.length === 0 ? (
        <div className="rounded-2xl border border-(--border) bg-(--card) p-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-(--background) text-xl text-(--muted-foreground)">
            ◷
          </div>
          <p className="mt-3 font-medium text-(--foreground)">
            No audit records available
          </p>
          <p className="mt-1 text-sm text-(--muted-foreground)">
            Audit activity will appear here when the audit logging API is
            implemented and connected.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-(--border) bg-(--card)">
          <div className="overflow-x-auto">
            <table className="w-full min-w-187.5 text-left text-sm">
              <thead className="bg-(--background)">
                <tr className="border-b border-(--border) text-xs uppercase tracking-wide text-(--muted-foreground)">
                  <th className="px-5 py-4">Date and time</th>
                  <th className="px-5 py-4">Actor</th>
                  <th className="px-5 py-4">Action</th>
                  <th className="px-5 py-4">Target</th>
                  <th className="px-5 py-4">Description</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-(--border)">
                {events.map((event) => (
                  <tr key={event.id} className="hover:bg-(--background)/60">
                    <td className="whitespace-nowrap px-5 py-4 text-xs text-(--muted-foreground)">
                      {formatDate(event.created_at)}
                    </td>

                    <td className="px-5 py-4 text-(--foreground)">
                      {event.actor_email || "System"}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${getActionStyle(event.action)}`}
                      >
                        {event.action}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-(--foreground)">
                      <span>{event.object_type || "—"}</span>
                      {event.object_id && (
                        <span className="mt-1 block text-xs text-(--muted-foreground)">
                          ID: {event.object_id}
                        </span>
                      )}
                    </td>

                    <td className="max-w-xs px-5 py-4 text-(--muted-foreground)">
                      {event.description || "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
