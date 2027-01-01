"use client";

export function DoctorClinicalNotes({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-(--foreground)">
        Clinical notes
      </label>

      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={5}
        placeholder="Enter consultation findings, symptoms and examination..."
        className="w-full rounded-xl border border-(--border) bg-(--background) p-3 text-sm text-(--foreground) outline-none focus:border-burgundy-500"
      />
    </div>
  );
}