import Link from "next/link";

interface Props {
  mrn: string;
  onRegisterAnother: () => void;
}

export function PatientRegistrationSuccess({
  mrn,
  onRegisterAnother,
}: Props) {
  return (
    <div className="mx-auto max-w-xl space-y-6 rounded-2xl border border-(--border) bg-(--surface) p-7 text-center shadow-xl sm:p-10">
      <div className="mx-auto flex size-16 items-center justify-center rounded-2xl border border-(--secondary)/25 bg-(--secondary)/10 text-(--secondary)">
        <svg viewBox="0 0 24 24" fill="none" className="size-8">
          <path d="m5 12 5 5L20 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-(--secondary)">
          Registration completed
        </p>
        <h2 className="mt-2 text-2xl font-extrabold text-(--foreground)">
          Patient registered successfully
        </h2>
        <p className="mt-2 text-sm leading-6 text-(--muted)">
          The hospital registration service has assigned the following
          Medical Record Number.
        </p>
      </div>

      <div className="rounded-xl border border-(--secondary)/25 bg-(--secondary)/5 p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-(--muted)">
          Medical Record Number
        </p>
        <p className="mt-2 break-all text-2xl font-extrabold tracking-wider text-(--primary)">
          {mrn}
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onRegisterAnother}
          className="hms-button-primary min-h-12 flex-1 rounded-xl px-5 text-sm font-bold"
        >
          Register another patient
        </button>

        <Link
          href="/dashboard"
          className="flex min-h-12 flex-1 items-center justify-center rounded-xl border border-(--border) px-5 text-sm font-bold text-(--foreground) transition hover:bg-(--surface-secondary)"
        >
          Return to dashboard
        </Link>
      </div>
    </div>
  );
}