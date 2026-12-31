"use client";
import { useEffect, useState } from "react";
import { refundService } from "../services/refundService";
import type { Refund } from "../types/refund.types";

export function useRefunds() {
  const [data, setData] = useState<Refund[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let active = true;
    refundService.list().then((result) => { if (active) setData(result); })
      .catch((err: unknown) => { if (active) setError(err instanceof Error ? err.message : "Unable to load records."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  return { data, loading, error };
}
