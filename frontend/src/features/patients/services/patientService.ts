
import { apiRequest } from "@/lib/api/api-client";

import type {
  PatientRegistrationData,
  PatientRegistrationResult,
} from "../types/patient.types";

interface PatientRegistrationApiResponse {
  mrn: string;
  patient: {
    id: string;
    mrn: string;
    first_name: string;
    last_name: string;
    phone: string;
  };
  detail: string;
}

/**
 * Registers a patient through the central Django API.
 *
 * The backend is responsible for generating the permanent MRN.
 */
export async function registerPatient(
  data: PatientRegistrationData,
): Promise<PatientRegistrationResult> {
  const response = await apiRequest<PatientRegistrationApiResponse>(
    "patients/",
    {
      method: "POST",
      body: JSON.stringify(data),
    },
  );

  if (!response.mrn) {
    throw new Error(
      "The server did not return a Medical Record Number.",
    );
  }

  return {
    mrn: response.mrn,
  };
}
