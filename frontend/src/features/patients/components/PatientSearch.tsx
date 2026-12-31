
"use client";

interface PatientSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function PatientSearch({
  value,
  onChange,
}: PatientSearchProps) {
  return (
    <div className="relative w-full">
      <label
        htmlFor="patient-search"
        className="sr-only"
      >
        Search patients
      </label>

      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-(--muted)"
      >
        <circle
          cx="10.8"
          cy="10.8"
          r="6.8"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="m16 16 4.2 4.2"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>

      <input
        id="patient-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by patient name, MRN or phone..."
        className="h-12 w-full rounded-xl border border-(--border) bg-(--surface) pl-12 pr-4 text-sm text-(--foreground) outline-none transition placeholder:text-(--muted) focus:border-(--primary) focus:ring-2 focus:ring-(--primary)/15"
      />
    </div>
  );
}
