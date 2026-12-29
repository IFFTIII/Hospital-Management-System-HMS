"use client";

import { useCallback, useEffect, useState } from "react";
import { listMemberships } from "../services/membership.service";
import type { DepartmentMembership } from "../types/membership.types";

export function useMemberships() {
  const [memberships, setMemberships] = useState<DepartmentMembership[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setMemberships(await listMemberships());
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to load memberships.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void refresh(); }, [refresh]);
  return { memberships, loading, error, refresh };
}
