export function AppointmentDateTime({ date, time, onDateChange, onTimeChange }: {
  date: string; time: string; onDateChange: (value: string) => void; onTimeChange: (value: string) => void;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="block space-y-2">
        <span className="text-sm font-medium text-(--foreground)">Appointment date</span>
        <input className="hms-input w-full" type="date" value={date} onChange={(e) => onDateChange(e.target.value)} />
      </label>
      <label className="block space-y-2">
        <span className="text-sm font-medium text-(--foreground)">Appointment time</span>
        <input className="hms-input w-full" type="time" value={time} onChange={(e) => onTimeChange(e.target.value)} />
      </label>
    </div>
  );
}
