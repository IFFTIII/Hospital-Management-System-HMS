export type PatientGender = "male" | "female" | "other";

export type BloodGroup =
  | "A+"
  | "A-"
  | "B+"
  | "B-"
  | "AB+"
  | "AB-"
  | "O+"
  | "O-"
  | "unknown";

export interface PatientRegistrationData {
  first_name: string;
  last_name: string;
  date_of_birth: string;
  gender: PatientGender;
  marital_status: string;
  phone: string;
  email: string;
  address: string;
  blood_group: BloodGroup;
  allergies: string;
  medical_notes: string;
  emergency_contact_name: string;
  emergency_contact_relationship: string;
  emergency_contact_phone: string;
}

export interface PatientRegistrationResult {
  mrn: string;
}

export type RegisterPatient = (
  data: PatientRegistrationData,
) => Promise<PatientRegistrationResult>;