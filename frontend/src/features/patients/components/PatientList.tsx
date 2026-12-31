
import Link from "next/link";

export interface PatientListItem {
  id: string;
  mrn: string;
  first_name: string;
  last_name: string;
  phone: string;
  email?: string;
  date_of_birth?: string;
}

interface PatientListProps {
  patients: PatientListItem[];
  isLoading?: boolean;
}

export function PatientList({
  patients,
  isLoading = false,
}: PatientListProps) {
  if (isLoading) {
    return (
      <div className="rounded-2xl border border-(--border) bg-(--surface) p-12 text-center">
        <div className="mx-auto size-8 animate-spin rounded-full border-2 border-(--border) border-t-(--primary)" />
        <p className="mt-4 text-sm text-(--muted)">
          Loading patients...
        </p>
      </div>
    );
  }

  if (patients.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-(--border) bg-(--surface) px-6 py-16 text-center">
        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-(--primary)/10 text-(--primary)">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="size-8"
          >
            <path
              d="M16 20v-1.5a4.5 4.5 0 0 0-4.5-4.5h-3A4.5 4.5 0 0 0 4 18.5V20M10 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM19 8v6M22 11h-6"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h3 className="mt-5 text-lg font-bold text-(--foreground)">
          No patients found
        </h3>

        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-(--muted)">
          Patients registered in the hospital will appear here.
          You can register a new patient to create their permanent
          medical record.
        </p>

        <Link
          href="/dashboard/patients/register"
          className="hms-button-primary mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold transition hover:-translate-y-0.5"
        >
          <span aria-hidden="true">+</span>
          Register New Patient
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-(--border) bg-(--surface)">
      <div className="overflow-x-auto">
        <table className="w-full min-w-180 text-left">
          <thead className="border-b border-(--border) bg-(--surface-secondary)">
            <tr className="text-xs font-bold uppercase tracking-wider text-(--muted)">
              <th className="px-5 py-4">Patient</th>
              <th className="px-5 py-4">Medical record number</th>
              <th className="px-5 py-4">Phone</th>
              <th className="px-5 py-4">Email</th>
              <th className="px-5 py-4 text-right">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-(--border)">
            {patients.map((patient) => (
              <tr
                key={patient.id}
                className="transition hover:bg-(--surface-secondary)"
              >
                <td className="px-5 py-4">
                  <p className="font-semibold text-(--foreground)">
                    {patient.first_name} {patient.last_name}
                  </p>
                </td>

                <td className="px-5 py-4">
                  <span className="rounded-lg bg-(--primary)/10 px-3 py-1.5 text-xs font-bold text-(--primary)">
                    {patient.mrn}
                  </span>
                </td>

                <td className="px-5 py-4 text-sm text-(--muted)">
                  {patient.phone}
                </td>

                <td className="px-5 py-4 text-sm text-(--muted)">
                  {patient.email || "—"}
                </td>

                <td className="px-5 py-4 text-right">
                  <Link
                    href={`/dashboard/patients/${patient.id}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-(--border) px-3 py-2 text-xs font-bold text-(--foreground) transition hover:border-(--primary) hover:text-(--primary)"
                  >
                    View profile
                    <span aria-hidden="true">→</span>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
