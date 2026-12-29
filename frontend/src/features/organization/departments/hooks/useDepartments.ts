"use client";

import { useCallback, useEffect, useState } from "react";
import { listDepartments } from "../services/department.service";
import type { Department } from "../types/department.types";

export function useDepartments() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setDepartments(await listDepartments());
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to load departments.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void refresh(); }, [refresh]);
  return { departments, loading, error, refresh };
}
