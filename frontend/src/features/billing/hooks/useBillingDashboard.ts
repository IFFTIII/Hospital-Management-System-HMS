"use client";
import { useEffect, useState } from "react";
import { billingService } from "../services/billingService";
import type { BillingDashboardSummary } from "../types/billing.types";

export function useBillingDashboard() {
  const [data, setData] = useState<BillingDashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let active = true;
    billingService.dashboard().then((result) => { if (active) setData(result); })
      .catch((err: unknown) => { if (active) setError(err instanceof Error ? err.message : "Unable to load billing summary."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  return { data, loading, error };
}
