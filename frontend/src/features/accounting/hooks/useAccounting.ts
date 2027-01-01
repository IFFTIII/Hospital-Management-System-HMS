"use client";

import { useCallback, useEffect, useState } from "react";
import { accountingService } from "../services/accountingService";

export function useAccountingResource<T>(loader: () => Promise<T>, dependencies: unknown[] = []) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await loader());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load accounting data.");
    } finally {
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);

  useEffect(() => { void reload(); }, [reload]);
  return { data, loading, error, reload };
}

export function useAccountingDashboard() {
  return useAccountingResource(() => accountingService.dashboard(), []);
}
export function useAccounts() {
  return useAccountingResource(() => accountingService.accounts(), []);
}
export function useJournals() {
  return useAccountingResource(() => accountingService.journals(), []);
}
export function useCashBankAccounts() {
  return useAccountingResource(() => accountingService.cashBankAccounts(), []);
}
export function useAccountingPeriods() {
  return useAccountingResource(() => accountingService.periods(), []);
}
export function useReconciliations() {
  return useAccountingResource(() => accountingService.reconciliations(), []);
}
