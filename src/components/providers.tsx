"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export type Theme = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function useThemeContext() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error(
      "useThemeContext must be used within a Theme provider",
    );
  }
  return context;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const themeSwitchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  const getSystemTheme = useCallback(
    () =>
      window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light",
    [],
  );

  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window === "undefined") return "system";
    return (localStorage.getItem("theme") as Theme) || "system";
  });
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(() => {
    if (typeof window === "undefined") return "light";
    return getSystemTheme();
  });

  const applyTheme = useCallback((newTheme: Theme, systemMode: ResolvedTheme) => {
    const root = document.documentElement;
    const resolvedTheme = newTheme === "system" ? systemMode : newTheme;
    const oppositeTheme = resolvedTheme === "dark" ? "light" : "dark";
    const currentResolvedTheme = root.classList.contains("dark")
      ? "dark"
      : root.classList.contains("light")
        ? "light"
        : null;
    const isThemeChanging = currentResolvedTheme !== resolvedTheme;

    if (isThemeChanging) {
      root.setAttribute("data-theme-switching", "true");
      if (themeSwitchTimeoutRef.current) {
        clearTimeout(themeSwitchTimeoutRef.current);
      }
      themeSwitchTimeoutRef.current = setTimeout(() => {
        root.removeAttribute("data-theme-switching");
        themeSwitchTimeoutRef.current = null;
      }, 120);
    }

    if (root.classList.contains(oppositeTheme)) {
      root.classList.remove(oppositeTheme);
    }
    if (!root.classList.contains(resolvedTheme)) {
      root.classList.add(resolvedTheme);
    }
    if (root.getAttribute("data-theme") !== newTheme) {
      root.setAttribute("data-theme", newTheme);
    }
    if (root.style.colorScheme !== resolvedTheme) {
      root.style.colorScheme = resolvedTheme;
    }
  }, []);

  useEffect(() => {
    applyTheme(theme, systemTheme);
  }, [theme, systemTheme, applyTheme]);

  const setTheme = useCallback((newTheme: Theme) => {
    setThemeState((prevTheme) => {
      if (prevTheme === newTheme) return prevTheme;
      if (newTheme === "system") {
        setSystemTheme(getSystemTheme());
      }
      localStorage.setItem("theme", newTheme);
      return newTheme;
    });
  }, [getSystemTheme]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (event: MediaQueryListEvent) => {
      if (theme === "system") {
        setSystemTheme(event.matches ? "dark" : "light");
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [theme]);

  useEffect(() => {
    return () => {
      if (themeSwitchTimeoutRef.current) {
        clearTimeout(themeSwitchTimeoutRef.current);
      }
    };
  }, []);

  const themeContextValue = useMemo(
    () => ({
      theme,
      resolvedTheme: theme === "system" ? systemTheme : theme,
      setTheme,
    }),
    [theme, systemTheme, setTheme],
  );

  return (
    <ThemeContext.Provider value={themeContextValue}>
      {children}
    </ThemeContext.Provider>
  );
}
