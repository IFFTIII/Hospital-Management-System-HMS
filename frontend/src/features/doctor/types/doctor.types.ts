export interface DoctorStatsSummary {
  appointments_today: number;
  waiting_patients: number;
  completed_consultations: number;
  pending_lab_orders: number;
}

export interface DoctorAppointment {
  id: string;
  patient_id: string;
  patient_name: string;
  mrn: string;
  appointment_date: string;
  appointment_time: string;
  department?: string;
  status: string;
  reason?: string;
}

export interface DoctorQueuePatient {
  id: string;
  appointment_id: string;
  patient_id: string;
  patient_name: string;
  mrn: string;
  token_number: string;
  status: string;
  appointment_time?: string;
}

export interface DoctorScheduleItem {
  id: string;
  date: string;
  start_time: string;
  end_time: string;
  title: string;
  type?: string;
}

export interface DoctorPatient {
  id: string;
  mrn: string;
  full_name: string;
  age?: number;
  gender?: string;
  phone?: string;
  last_visit?: string;
}

export interface ConsultationPayload {
  appointment_id: string;
  patient_id: string;
  clinical_notes: string;
  diagnosis: string;
  prescription: string;
  lab_orders: string[];
}

export interface DoctorDashboardData {
  summary: DoctorStatsSummary;
  appointments: DoctorAppointment[];
  queue: DoctorQueuePatient[];
  schedule: DoctorScheduleItem[];
  recent_patients: DoctorPatient[];
}