"use client";
import { useState } from "react";
import { receiptService } from "../services/receiptService";
import type { Receipt } from "../types/receipt.types";
export function useReceipts() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function getReceipt(id: string): Promise<Receipt> {
    setLoading(true); setError(null);
    try { return await receiptService.get(id); }
    catch (err) { const message = err instanceof Error ? err.message : "Unable to load receipt."; setError(message); throw err; }
    finally { setLoading(false); }
  }
  return { getReceipt, loading, error };
}
