import type {
  PatientRegistrationData,
} from "../types/patient.types";
import { PatientFormField } from "./PatientFormField";
import { PatientFormSection } from "./PatientFormSection";

interface Props {
  data: PatientRegistrationData;
  onChange: (field: keyof PatientRegistrationData, value: string) => void;
}

export function PatientMedicalInfo({ data, onChange }: Props) {
  return (
    <PatientFormSection
      title="Medical information"
      description="Record initial medical information where available."
      icon={
        <svg viewBox="0 0 24 24" fill="none" className="size-5">
          <path d="M12 3v18M3 12h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      }
    >
      <PatientFormField label="Blood group" htmlFor="patient-blood-group">
        <select
          id="patient-blood-group"
          value={data.blood_group}
          onChange={(e) => onChange("blood_group", e.target.value)}
          className="auth-field hms-input"
        >
          <option value="unknown">Unknown</option>
          {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((group) => (
            <option key={group} value={group}>{group}</option>
          ))}
        </select>
      </PatientFormField>

      <div className="sm:col-span-2">
        <PatientFormField label="Known allergies" htmlFor="patient-allergies">
          <textarea
            id="patient-allergies"
            rows={2}
            value={data.allergies}
            onChange={(e) => onChange("allergies", e.target.value)}
            className="auth-field hms-input min-h-20 resize-y py-3"
            placeholder="Enter known allergies, or leave blank if not provided."
          />
        </PatientFormField>
      </div>

      <div className="sm:col-span-2">
        <PatientFormField label="Additional medical notes" htmlFor="patient-medical-notes">
          <textarea
            id="patient-medical-notes"
            rows={3}
            value={data.medical_notes}
            onChange={(e) => onChange("medical_notes", e.target.value)}
            className="auth-field hms-input min-h-24 resize-y py-3"
            placeholder="Optional initial registration notes..."
          />
        </PatientFormField>
      </div>
    </PatientFormSection>
  );
}