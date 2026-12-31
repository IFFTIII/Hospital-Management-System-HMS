"use client";
import { useEffect, useState } from "react";
import { billingService } from "../services/billingService";
import type { PatientBillingData } from "../types/billing.types";
export function usePatientBilling(patientId: string) {
  const [data, setData] = useState<PatientBillingData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let active = true;
    billingService.patient(patientId).then((value) => { if (active) setData(value); })
      .catch((err: unknown) => { if (active) setError(err instanceof Error ? err.message : "Unable to load patient billing."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [patientId]);
  return { data, loading, error };
}
