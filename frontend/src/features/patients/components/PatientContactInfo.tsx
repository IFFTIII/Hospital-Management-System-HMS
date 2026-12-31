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

export function PatientContactInfo({ data, errors, onChange }: Props) {
  return (
    <PatientFormSection
      title="Contact information"
      description="Provide the patient's contact details and residential address."
      icon={
        <svg viewBox="0 0 24 24" fill="none" className="size-5">
          <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-11Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="m5 6 7 6 7-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      }
    >
      <PatientFormField label="Phone number" htmlFor="patient-phone" required error={errors.phone}>
        <input
          id="patient-phone"
          type="tel"
          autoComplete="tel"
          value={data.phone}
          onChange={(e) => onChange("phone", e.target.value)}
          className="auth-field hms-input"
          placeholder="Enter phone number"
          required
        />
      </PatientFormField>

      <PatientFormField label="Email address" htmlFor="patient-email" error={errors.email}>
        <input
          id="patient-email"
          type="email"
          autoComplete="email"
          value={data.email}
          onChange={(e) => onChange("email", e.target.value)}
          className="auth-field hms-input"
          placeholder="patient@example.com"
        />
      </PatientFormField>

      <div className="sm:col-span-2">
        <PatientFormField label="Residential address" htmlFor="patient-address" required error={errors.address}>
          <textarea
            id="patient-address"
            autoComplete="street-address"
            rows={3}
            value={data.address}
            onChange={(e) => onChange("address", e.target.value)}
            className="auth-field hms-input min-h-24 resize-y py-3"
            placeholder="House, street, area, city..."
            required
          />
        </PatientFormField>
      </div>
    </PatientFormSection>
  );
}