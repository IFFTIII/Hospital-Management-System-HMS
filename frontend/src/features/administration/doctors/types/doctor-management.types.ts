
export interface Doctor {
  id: string;
  doctor_code: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  specialty: string;
  qualification: string;
  license_number: string;
  department_name: string;
  bio: string;
  is_active: boolean;
  created_at: string;
}

export interface CreateDoctorPayload {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  phone: string;
  doctor_code: string;
  specialty: string;
  qualification: string;
  license_number: string;
  department_name: string;
  bio: string;
}

export interface DoctorListResponse {
  results?: Doctor[];
  count?: number;
}

export interface DoctorStatusPayload {
  is_active: boolean;
}
