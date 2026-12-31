
import { PatientProfile } from "@/features/patients/components/PatientProfile";

interface PatientProfileRouteProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function PatientProfileRoute({
  params,
}: PatientProfileRouteProps) {
  const { id } = await params;

  return <PatientProfile patientId={id} />;
}
