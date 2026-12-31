"use client";

import { useCallback, useEffect, useState } from "react";
import { apiRequest } from "@/lib/api/client";
import type { QueueEntry } from "../types/queue.types";

export function useWaitingQueue() {
  const [queue, setQueue] = useState<QueueEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const refresh = useCallback(async () => {
    setIsLoading(true);
    try { setQueue(await apiRequest<QueueEntry[]>("reception/queue/")); setError(null); }
    catch (err) { setError(err instanceof Error ? err.message : "Unable to load queue."); }
    finally { setIsLoading(false); }
  }, []);
  useEffect(() => { void refresh(); }, [refresh]);
  return { queue, isLoading, error, refresh };
}
