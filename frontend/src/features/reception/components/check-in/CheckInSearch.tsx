"use client";

export function CheckInSearch({ value, onChange, onSearch }: {
  value: string; onChange: (value: string) => void; onSearch: () => void;
}) {
  return <form className="flex flex-col gap-2 sm:flex-row" onSubmit={(e) => { e.preventDefault(); onSearch(); }}>
    <input className="hms-input min-w-0 flex-1" value={value} onChange={(e) => onChange(e.target.value)} placeholder="Search patient name, MRN or appointment ID" />
    <button className="rounded-xl bg-burgundy-700 px-5 py-2.5 text-sm font-semibold text-white">Search</button>
  </form>;
}
