export type AppointmentStatus =
  | "scheduled"
  | "checked_in"
  | "in_consultation"
  | "completed"
  | "cancelled"
  | "no_show";

export interface PatientOption {
  id: string;
  mrn: string;
  first_name: string;
  last_name: string;
  phone?: string;
}

export interface DoctorOption {
  id: string;
  full_name: string;
  department_id?: string;
  department_name?: string;
}

export interface DepartmentOption {
  id: string;
  name: string;
}

export interface Appointment {
  id: string;
  patient: PatientOption;
  doctor: DoctorOption;
  department: DepartmentOption;
  appointment_date: string;
  appointment_time: string;
  reason?: string;
  status: AppointmentStatus;
  payment_status: "pending" | "paid" | "refunded";
  consultation_fee?: string | number;
  token_number?: string | null;
  created_at?: string;
}

export interface CreateAppointmentInput {
  patient_id: string;
  doctor_id: string;
  department_id: string;
  appointment_date: string;
  appointment_time: string;
  reason?: string;
}

export interface AppointmentFiltersValue {
  search: string;
  status: AppointmentStatus | "all";
  date: string;
}
