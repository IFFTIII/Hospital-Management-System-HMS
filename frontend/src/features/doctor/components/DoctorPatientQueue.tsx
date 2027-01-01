import type { DoctorQueuePatient } from "../types/doctor.types";
import { getDoctorStatusClass } from "../utils/doctor.utils";

export function DoctorPatientQueue({
  patients,
}: {
  patients: DoctorQueuePatient[];
}) {
  return (
    <section
      id="queue"
      className="rounded-2xl border border-(--border) bg-(--surface) p-5"
    >
      <h2 className="mb-4 text-lg font-semibold text-(--foreground)">
        Patient queue
      </h2>

      {patients.length === 0 ? (
        <p className="text-sm text-(--muted-foreground)">
          No patients currently in the queue.
        </p>
      ) : (
        <div className="space-y-3">
          {patients.map((patient) => (
            <div
              key={patient.id}
              className="flex items-center justify-between gap-3 border-b border-(--border) pb-3 last:border-0"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-burgundy-500/10 font-bold text-burgundy-400">
                  {patient.token_number}
                </div>

                <div>
                  <p className="font-medium text-(--foreground)">
                    {patient.patient_name}
                  </p>

                  <p className="text-xs text-(--muted-foreground)">
                    MRN: {patient.mrn}
                  </p>
                </div>
              </div>

              <span
                className={`rounded-full px-3 py-1 text-xs ${getDoctorStatusClass(patient.status)}`}
              >
                {patient.status.replace("_", " ")}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}