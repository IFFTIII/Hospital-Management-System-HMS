"use client";

import { useRouter } from "next/navigation";
import { AppointmentForm } from "@/features/appointments/components/AppointmentForm";

export default function NewAppointmentRoute() {
  const router = useRouter();
  return <main className="mx-auto max-w-4xl space-y-5 p-4 sm:p-6">
    <header><p className="text-sm text-(--muted)">Reception workspace</p><h1 className="text-2xl font-bold">New appointment</h1></header>
    <AppointmentForm onCreated={(id) => router.push(`/dashboard/appointments/${id}`)} />
  </main>;
}
