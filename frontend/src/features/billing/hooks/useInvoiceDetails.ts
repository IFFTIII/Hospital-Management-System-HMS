"use client";
import { useEffect, useState } from "react";
import { invoiceService } from "../services/invoiceService";
import type { Invoice } from "../types/invoice.types";
export function useInvoiceDetails(id: string) {
  const [data, setData] = useState<Invoice | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let active = true;
    invoiceService.get(id).then((value) => { if (active) setData(value); })
      .catch((err: unknown) => { if (active) setError(err instanceof Error ? err.message : "Unable to load invoice."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);
  return { data, loading, error };
}
