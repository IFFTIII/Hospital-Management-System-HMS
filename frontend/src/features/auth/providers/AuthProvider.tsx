"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";

import {
  clearCsrfToken,
  setCsrfToken,
} from "@/lib/api/api-client";

import { AuthService } from "../services/auth.service";

import type {
  AuthContextValue,
  AuthUser,
  LoginCredentials,
} from "../types/auth.types";

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined,
);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshUser = useCallback(async (): Promise<void> => {
    const response = await AuthService.getCurrentUser();
    setUser(response.user);
  }, []);

  const login = useCallback(
    async (credentials: LoginCredentials): Promise<void> => {
      const response = await AuthService.login(credentials);

      setCsrfToken(response.csrfToken);
      setUser(response.user);
    },
    [],
  );

  const clearAuthentication = useCallback((): void => {
    setUser(null);
    clearCsrfToken();
  }, []);

  const logout = useCallback(async (): Promise<void> => {
    await AuthService.logout();
    clearAuthentication();
  }, [clearAuthentication]);

  useEffect(() => {
    let isMounted = true;

    async function initializeAuthentication(): Promise<void> {
      try {
        const response = await AuthService.getCurrentUser();

        if (isMounted) {
          setUser(response.user);
        }
      } catch {
        if (isMounted) {
          setUser(null);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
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
      isAuthenticated: user !== null,
      isLoading,
      login,
      logout,
      clearAuthentication,
      refreshUser,
    }),
    [
      user,
      isLoading,
      login,
      logout,
      clearAuthentication,
      refreshUser,
    ],
  );

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}