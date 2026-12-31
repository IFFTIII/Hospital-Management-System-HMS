
import Link from "next/link";

interface PatientProfileProps {
  patientId: string;
}

export function PatientProfile({
  patientId,
}: PatientProfileProps) {
  return (
    <main className="min-h-full space-y-7 p-4 sm:p-6 lg:p-8">
      <Link
        href="/dashboard/patients"
        className="inline-flex items-center gap-2 text-sm font-semibold text-(--muted) transition hover:text-(--primary)"
      >
        <span aria-hidden="true">←</span>
        Back to patients
      </Link>

      <header className="rounded-2xl border border-(--border) bg-(--surface) p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-(--primary)/10 text-2xl font-extrabold text-(--primary)">
            ?
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-(--secondary)">
              Patient medical record
            </p>

            <h1 className="mt-1 text-2xl font-extrabold text-(--foreground)">
              Patient Profile
            </h1>

            <p className="mt-1 text-sm text-(--muted)">
              Patient ID: {patientId}
            </p>
          </div>
        </div>
      </header>

      <section className="rounded-2xl border border-dashed border-(--border) bg-(--surface) px-6 py-14 text-center">
        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-(--surface-secondary) text-(--muted)">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="size-7"
          >
            <path
              d="M12 8v4m0 4h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <h2 className="mt-4 text-lg font-bold text-(--foreground)">
          Patient information not loaded
        </h2>

        <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-(--muted)">
          The patient profile layout is ready. Patient information,
          medical history and documents will appear here after
          connecting the patient detail API.
        </p>

        <Link
          href="/dashboard/patients"
          className="mt-6 inline-flex min-h-10 items-center rounded-xl border border-(--border) px-4 text-sm font-bold text-(--foreground) transition hover:bg-(--surface-secondary)"
        >
          Return to patient directory
        </Link>
      </section>
    </main>
  );
}
