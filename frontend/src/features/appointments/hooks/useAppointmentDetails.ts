"use client";

import { useEffect, useState } from "react";
import { appointmentService } from "../services/appointmentService";
import type { Appointment } from "../types/appointment.types";

export function useAppointmentDetails(id: string) {
  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    appointmentService.get(id)
      .then((result) => { if (active) setAppointment(result); })
      .catch((err: unknown) => {
        if (active) setError(err instanceof Error ? err.message : "Unable to load appointment.");
      })
      .finally(() => { if (active) setIsLoading(false); });
    return () => { active = false; };
  }, [id]);

  return { appointment, isLoading, error };
}
