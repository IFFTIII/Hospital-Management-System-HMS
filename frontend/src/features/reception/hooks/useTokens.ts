"use client";

import { useCallback, useEffect, useState } from "react";
import { tokenService } from "../services/tokenService";
import type { ConsultationToken } from "../types/token.types";

export function useTokens() {
  const [tokens, setTokens] = useState<ConsultationToken[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const refresh = useCallback(async () => {
    setIsLoading(true);
    try { setTokens(await tokenService.list()); setError(null); }
    catch (err) { setError(err instanceof Error ? err.message : "Unable to load tokens."); }
    finally { setIsLoading(false); }
  }, []);
  useEffect(() => { void refresh(); }, [refresh]);
  return { tokens, isLoading, error, refresh };
}
