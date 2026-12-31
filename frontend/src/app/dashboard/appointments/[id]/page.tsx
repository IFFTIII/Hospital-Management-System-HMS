import { AppointmentDetails } from "@/features/appointments/components/AppointmentDetails";

interface Props { params: Promise<{ id: string }> }

export default async function AppointmentDetailsRoute({ params }: Props) {
  const { id } = await params;
  return <AppointmentDetails appointmentId={id} />;
}
