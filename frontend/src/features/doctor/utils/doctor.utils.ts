export function formatDoctorDate(value: string) {
  if (!value) return "—";

  return new Intl.DateTimeFormat("en-PK", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export function formatDoctorTime(value: string) {
  if (!value) return "—";

  const [hours, minutes] = value.split(":");
  const date = new Date();

  date.setHours(Number(hours), Number(minutes), 0, 0);

  return new Intl.DateTimeFormat("en-PK", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

export function getDoctorStatusClass(status: string) {
  switch (status.toLowerCase()) {
    case "completed":
      return "bg-emerald-500/10 text-emerald-500";

    case "waiting":
    case "pending":
      return "bg-amber-500/10 text-amber-500";

    case "in_progress":
      return "bg-blue-500/10 text-blue-500";

    case "cancelled":
      return "bg-red-500/10 text-red-500";

    default:
      return "bg-(--surface-hover) text-(--muted-foreground)";
  }
}