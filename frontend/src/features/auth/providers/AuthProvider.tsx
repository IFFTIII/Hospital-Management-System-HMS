"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";

import { ApiError } from "@/lib/api/api-error";
import { clearCsrfToken, setCsrfToken } from "@/lib/api/api-client";

import { AuthService } from "../services/auth.service";

import type {
  AuthContextValue,
  AuthStatus,
  AuthUser,
  LoginCredentials,
} from "../types/auth.types";

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined,
);

interface AuthProviderProps {
  children: ReactNode;
}

function getAuthenticationError(error: unknown): {
  status: AuthStatus;
  message: string;
} {
  if (error instanceof ApiError && error.status === 401) {
    return {
      status: "unauthenticated",
      message: "Your session has expired. Please sign in again.",
    };
  }

  return {
    status: "unavailable",
    message:
      "Unable to verify your session. Check your connection and try again.",
  };
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [authStatus, setAuthStatus] = useState<AuthStatus>("loading");
  const [authError, setAuthError] = useState<string | null>(null);

  const requestIdRef = useRef(0);

  const clearAuthentication = useCallback((): void => {
    requestIdRef.current += 1;

    setUser(null);
    setAuthStatus("unauthenticated");
    setAuthError(null);
    clearCsrfToken();
  }, []);

  const refreshUser = useCallback(async (): Promise<void> => {
    const requestId = ++requestIdRef.current;

    if (authStatus !== "authenticated") {
      setAuthStatus("loading");
    }

    setAuthError(null);

    try {
      const response = await AuthService.getCurrentUser();

      if (requestId !== requestIdRef.current) {
        return;
      }

      setUser(response.user);
      setAuthStatus("authenticated");
      setAuthError(null);
    } catch (error: unknown) {
      if (requestId !== requestIdRef.current) {
        throw error;
      }

      const result = getAuthenticationError(error);

      if (result.status === "unauthenticated") {
        setUser(null);
        clearCsrfToken();
      }

      setAuthStatus(result.status);
      setAuthError(result.message);

      throw error;
    }
  }, [authStatus]);

  const login = useCallback(
    async (credentials: LoginCredentials): Promise<void> => {
      const requestId = ++requestIdRef.current;

      setAuthError(null);

      const response = await AuthService.login(credentials);

      if (requestId !== requestIdRef.current) {
        return;
      }

      setCsrfToken(response.csrfToken);
      setUser(response.user);
      setAuthStatus("authenticated");
      setAuthError(null);
    },
    [],
  );

  const logout = useCallback(async (): Promise<void> => {
    const requestId = ++requestIdRef.current;

    await AuthService.logout();

    if (requestId !== requestIdRef.current) {
      return;
    }

    setUser(null);
    setAuthStatus("unauthenticated");
    setAuthError(null);
    clearCsrfToken();
  }, []);

  useEffect(() => {
    let isMounted = true;
    const requestId = ++requestIdRef.current;

    async function initializeAuthentication(): Promise<void> {
      try {
        const response = await AuthService.getCurrentUser();

        if (isMounted && requestId === requestIdRef.current) {
          setUser(response.user);
          setAuthStatus("authenticated");
          setAuthError(null);
        }
      } catch (error: unknown) {
        if (!isMounted || requestId !== requestIdRef.current) {
          return;
        }

        const result = getAuthenticationError(error);

        if (result.status === "unauthenticated") {
          setUser(null);
          clearCsrfToken();
        }

        setAuthStatus(result.status);
        setAuthError(result.message);
      }
    }

    void initializeAuthentication();

    return () => {
      isMounted = false;
    };
  }, []);

  const contextValue = useMemo<AuthContextValue>(
    () => ({
      user,
      authStatus,
      authError,
      isAuthenticated: authStatus === "authenticated" && user !== null,
      isLoading: authStatus === "loading",
      login,
      logout,
      clearAuthentication,
      refreshUser,
    }),
    [
      user,
      authStatus,
      authError,
      login,
      logout,
      clearAuthentication,
      refreshUser,
    ],
  );

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
}
