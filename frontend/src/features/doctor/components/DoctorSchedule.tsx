import type { DoctorScheduleItem } from "../types/doctor.types";
import { formatDoctorDate, formatDoctorTime } from "../utils/doctor.utils";

export function DoctorSchedule({
  schedule,
}: {
  schedule: DoctorScheduleItem[];
}) {
  return (
    <section className="rounded-2xl border border-(--border) bg-(--surface) p-5">
      <h2 className="mb-4 text-lg font-semibold text-(--foreground)">
        My schedule
      </h2>

      {schedule.length === 0 ? (
        <p className="text-sm text-(--muted-foreground)">
          No schedule entries available.
        </p>
      ) : (
        <div className="space-y-3">
          {schedule.map((item) => (
            <div
              key={item.id}
              className="rounded-xl bg-(--surface-hover) p-3"
            >
              <p className="font-medium text-(--foreground)">{item.title}</p>

              <p className="mt-1 text-sm text-(--muted-foreground)">
                {formatDoctorDate(item.date)} ·{" "}
                {formatDoctorTime(item.start_time)} –{" "}
                {formatDoctorTime(item.end_time)}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}