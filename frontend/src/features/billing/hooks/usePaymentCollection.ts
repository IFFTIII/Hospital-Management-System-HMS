"use client";
import { useState } from "react";
import { paymentService } from "../services/paymentService";
import type { CollectPaymentInput, Payment } from "../types/payment.types";
export function usePaymentCollection() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function collect(values: CollectPaymentInput): Promise<Payment> {
    setLoading(true); setError(null);
    try { return await paymentService.collect(values); }
    catch (err) { const message = err instanceof Error ? err.message : "Payment collection failed."; setError(message); throw err; }
    finally { setLoading(false); }
  }
  return { collect, loading, error };
}
