"use client";

import { PatientRegistrationPage } from "@/features/patients/components/PatientRegistrationPage";
import { registerPatient } from "@/features/patients/services/patientService";

export default function PatientRegistrationRoute() {
  return <PatientRegistrationPage onRegister={registerPatient} />;
}