import type { DoctorPatient } from "../types/doctor.types";
import { formatDoctorDate } from "../utils/doctor.utils";

export function DoctorRecentPatients({
  patients,
}: {
  patients: DoctorPatient[];
}) {
  return (
    <section className="rounded-2xl border border-(--border) bg-(--surface) p-5">
      <h2 className="mb-4 text-lg font-semibold text-(--foreground)">
        Recent patients
      </h2>

      {patients.length === 0 ? (
        <p className="text-sm text-(--muted-foreground)">
          No recent patients available.
        </p>
      ) : (
        <div className="space-y-3">
          {patients.map((patient) => (
            <div
              key={patient.id}
              className="border-b border-(--border) pb-3 last:border-0"
            >
              <p className="font-medium text-(--foreground)">
                {patient.full_name}
              </p>

              <p className="text-sm text-(--muted-foreground)">
                MRN: {patient.mrn}
              </p>

              {patient.last_visit && (
                <p className="mt-1 text-xs text-(--muted-foreground)">
                  Last visit: {formatDoctorDate(patient.last_visit)}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}