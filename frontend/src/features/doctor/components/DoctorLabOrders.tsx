"use client";

export function DoctorLabOrders({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-(--foreground)">
        Laboratory orders
      </label>

      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={3}
        placeholder="Enter requested tests, one test per line..."
        className="w-full rounded-xl border border-(--border) bg-(--background) p-3 text-sm text-(--foreground) outline-none focus:border-burgundy-500"
      />

      <p className="mt-1 text-xs text-(--muted-foreground)">
        Laboratory orders will be sent to the backend for processing.
      </p>
    </div>
  );
}