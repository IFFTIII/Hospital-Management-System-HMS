import type { DepartmentOption } from "../types/appointment.types";

export function DepartmentSelect({ departments = [], value, onChange }: {
  departments?: DepartmentOption[]; value: string; onChange: (value: string) => void;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-(--foreground)">Department</span>
      <select className="hms-input w-full" value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Select department</option>
        {departments.map((department) => <option key={department.id} value={department.id}>{department.name}</option>)}
      </select>
    </label>
  );
}
