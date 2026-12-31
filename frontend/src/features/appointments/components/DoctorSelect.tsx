import type { DoctorOption } from "../types/appointment.types";

export function DoctorSelect({ doctors = [], value, onChange }: {
  doctors?: DoctorOption[]; value: string; onChange: (value: string) => void;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-(--foreground)">Doctor</span>
      <select className="hms-input w-full" value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Select doctor</option>
        {doctors.map((doctor) => <option key={doctor.id} value={doctor.id}>{doctor.full_name}</option>)}
      </select>
    </label>
  );
}
