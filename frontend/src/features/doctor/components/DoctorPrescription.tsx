"use client";

export function DoctorPrescription({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-(--foreground)">
        Prescription
      </label>

      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={4}
        placeholder="Enter medication, dosage, frequency and duration..."
        className="w-full rounded-xl border border-(--border) bg-(--background) p-3 text-sm text-(--foreground) outline-none focus:border-burgundy-500"
      />
    </div>
  );
}