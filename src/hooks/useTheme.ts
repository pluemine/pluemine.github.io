"use client";

import { useThemeContext } from "@/components/providers";

export type { Theme, ResolvedTheme } from "@/components/providers";

export function useTheme() {
  const { theme, resolvedTheme, setTheme } = useThemeContext();
  return { theme, resolvedTheme, setTheme };
}
