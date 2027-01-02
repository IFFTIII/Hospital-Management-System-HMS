
export { DoctorManagementPage } from "./components/DoctorManagementPage";
export { DoctorList } from "./components/DoctorList";
export { DoctorRegistrationForm } from "./components/DoctorRegistrationForm";
export { DoctorProfileDetails } from "./components/DoctorProfileDetails";
export { DoctorStatusControl } from "./components/DoctorStatusControl";

export { useDoctors } from "./hooks/useDoctors";

export { doctorManagementService } from "./services/doctorManagementService";

export type {
  Doctor,
  CreateDoctorPayload,
  DoctorStatusPayload,
  DoctorListResponse,
} from "./types/doctor-management.types";
