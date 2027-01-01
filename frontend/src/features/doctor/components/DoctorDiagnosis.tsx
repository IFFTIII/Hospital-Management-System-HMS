"use client";

export function DoctorDiagnosis({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-(--foreground)">
        Diagnosis
      </label>

      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={3}
        placeholder="Enter diagnosis..."
        className="w-full rounded-xl border border-(--border) bg-(--background) p-3 text-sm text-(--foreground) outline-none focus:border-burgundy-500"
      />
    </div>
  );
}