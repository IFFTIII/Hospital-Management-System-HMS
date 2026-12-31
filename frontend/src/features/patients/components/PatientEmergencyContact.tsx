import type {
  PatientRegistrationData,
} from "../types/patient.types";
import type {
  PatientRegistrationErrors,
} from "../utils/patient.validation";
import { PatientFormField } from "./PatientFormField";
import { PatientFormSection } from "./PatientFormSection";

interface Props {
  data: PatientRegistrationData;
  errors: PatientRegistrationErrors;
  onChange: (field: keyof PatientRegistrationData, value: string) => void;
}

export function PatientEmergencyContact({ data, errors, onChange }: Props) {
  return (
    <PatientFormSection
      title="Emergency contact"
      description="Provide someone the hospital can contact when necessary."
      icon={
        <svg viewBox="0 0 24 24" fill="none" className="size-5">
          <path d="M12 3v18M3 12h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      }
    >
      <PatientFormField label="Contact person's name" htmlFor="emergency-name" required error={errors.emergency_contact_name}>
        <input
          id="emergency-name"
          value={data.emergency_contact_name}
          onChange={(e) => onChange("emergency_contact_name", e.target.value)}
          className="auth-field hms-input"
          placeholder="Full name"
          required
        />
      </PatientFormField>

      <PatientFormField label="Relationship" htmlFor="emergency-relationship">
        <input
          id="emergency-relationship"
          value={data.emergency_contact_relationship}
          onChange={(e) => onChange("emergency_contact_relationship", e.target.value)}
          className="auth-field hms-input"
          placeholder="e.g. Parent, spouse, sibling"
        />
      </PatientFormField>

      <PatientFormField label="Emergency phone number" htmlFor="emergency-phone" required error={errors.emergency_contact_phone}>
        <input
          id="emergency-phone"
          type="tel"
          value={data.emergency_contact_phone}
          onChange={(e) => onChange("emergency_contact_phone", e.target.value)}
          className="auth-field hms-input"
          placeholder="Enter contact number"
          required
        />
      </PatientFormField>
    </PatientFormSection>
  );
}