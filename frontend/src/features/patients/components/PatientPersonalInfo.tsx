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

export function PatientPersonalInfo({ data, errors, onChange }: Props) {
  return (
    <PatientFormSection
      title="Personal information"
      description="Enter the patient's basic identity details."
      icon={
        <svg viewBox="0 0 24 24" fill="none" className="size-5">
          <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M5 20c.5-4 3-6 7-6s6.5 2 7 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      }
    >
      <PatientFormField label="First name" htmlFor="patient-first-name" required error={errors.first_name}>
        <input
          id="patient-first-name"
          autoComplete="given-name"
          maxLength={150}
          value={data.first_name}
          onChange={(e) => onChange("first_name", e.target.value)}
          className="auth-field hms-input"
          placeholder="Enter first name"
          required
        />
      </PatientFormField>

      <PatientFormField label="Last name" htmlFor="patient-last-name" required error={errors.last_name}>
        <input
          id="patient-last-name"
          autoComplete="family-name"
          maxLength={150}
          value={data.last_name}
          onChange={(e) => onChange("last_name", e.target.value)}
          className="auth-field hms-input"
          placeholder="Enter last name"
          required
        />
      </PatientFormField>

      <PatientFormField label="Date of birth" htmlFor="patient-dob" required error={errors.date_of_birth}>
        <input
          id="patient-dob"
          type="date"
          autoComplete="bday"
          max={new Date().toISOString().slice(0, 10)}
          value={data.date_of_birth}
          onChange={(e) => onChange("date_of_birth", e.target.value)}
          className="auth-field hms-input"
          required
        />
      </PatientFormField>

      <PatientFormField label="Gender" htmlFor="patient-gender" required error={errors.gender}>
        <select
          id="patient-gender"
          value={data.gender}
          onChange={(e) => onChange("gender", e.target.value)}
          className="auth-field hms-input"
          required
        >
          <option value="">Select gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
      </PatientFormField>

      <PatientFormField label="Marital status" htmlFor="patient-marital-status">
        <select
          id="patient-marital-status"
          value={data.marital_status}
          onChange={(e) => onChange("marital_status", e.target.value)}
          className="auth-field hms-input"
        >
          <option value="">Select status</option>
          <option>Single</option>
          <option>Married</option>
          <option>Divorced</option>
          <option>Widowed</option>
          <option>Prefer not to say</option>
        </select>
      </PatientFormField>
    </PatientFormSection>
  );
}