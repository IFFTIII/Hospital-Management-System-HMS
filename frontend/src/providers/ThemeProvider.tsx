
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import type { ReactNode } from "react";

export type Theme = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

interface ThemeProviderProps {
  children: ReactNode;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(
  undefined,
);

const STORAGE_KEY = "hms-theme";
const THEME_CHANGE_EVENT = "hms-theme-change";

let fallbackTheme: Theme = "dark";

function isTheme(value: string | null): value is Theme {
  return value === "light" || value === "dark";
}

function applyTheme(theme: Theme): void {
  const root = document.documentElement;

  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
}

function getThemeSnapshot(): Theme {
  try {
    const savedTheme = window.localStorage.getItem(STORAGE_KEY);

    if (isTheme(savedTheme)) {
      fallbackTheme = savedTheme;
      return savedTheme;
    }

    return fallbackTheme;
  } catch {
    // Browser storage may be disabled or unavailable.
    return fallbackTheme;
  }
}

function getServerThemeSnapshot(): Theme {
  return "dark";
}

function subscribeToTheme(callback: () => void): () => void {
  function handleThemeChange() {
    callback();
  }

  window.addEventListener("storage", handleThemeChange);
  window.addEventListener(THEME_CHANGE_EVENT, handleThemeChange);

  return () => {
    window.removeEventListener("storage", handleThemeChange);
    window.removeEventListener(THEME_CHANGE_EVENT, handleThemeChange);
  };
}

function updateStoredTheme(nextTheme: Theme): void {
  fallbackTheme = nextTheme;

  try {
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
  } catch {
    // In-memory fallback keeps the theme functional for this session.
  }

  applyTheme(nextTheme);

  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const setTheme = useCallback((nextTheme: Theme) => {
    updateStoredTheme(nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    const currentTheme = getThemeSnapshot();

    updateStoredTheme(
      currentTheme === "dark" ? "light" : "dark",
    );
  }, []);

  const contextValue = useMemo(
    () => ({
      theme,
      isDark: theme === "dark",
      toggleTheme,
      setTheme,
    }),
    [theme, toggleTheme, setTheme],
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider.");
  }

  return context;
}
