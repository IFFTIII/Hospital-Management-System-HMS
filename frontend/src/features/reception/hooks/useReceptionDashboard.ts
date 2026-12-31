"use client";

import { useEffect, useState } from "react";
import { receptionService } from "../services/receptionService";
import type { ReceptionSummary } from "../types/reception.types";

export function useReceptionDashboard() {
  const [summary, setSummary] = useState<ReceptionSummary | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    receptionService.summary().then(setSummary).catch((err: unknown) =>
      setError(err instanceof Error ? err.message : "Unable to load reception summary."));
  }, []);
  return { summary, error };
}
