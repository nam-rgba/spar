import type { Theme } from "@/types/theme.type";
import { useCallback, useEffect, useState } from "react";

const THEME_KEY = "theme_mode";

export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const stored = localStorage.getItem(THEME_KEY) as Theme | null;
      if (stored) return stored;
      const prefersDark = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      return prefersDark ? "dark" : "light";
    } catch {
      return "light";
    }
  });

  // Áp dụng class lên <html>
  const applyThemeClass = useCallback((mode: Theme) => {
    const root = document.documentElement;

    root.classList.remove("theme-light", "theme-dark");
    root.classList.add(`theme-${mode}`);
  }, []);

  // Thay đổi theme
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem(THEME_KEY, newTheme);
    applyThemeClass(newTheme);
  };

  const changeTheme = (mode: Theme) => {
    setTheme(mode);
    localStorage.setItem(THEME_KEY, mode);
    applyThemeClass(mode);
  };

  // Apply theme class whenever theme changes
  useEffect(() => {
    applyThemeClass(theme);
  }, [applyThemeClass, theme]);

  return {
    theme,
    toggleTheme,
    changeTheme,
    isDark: theme === "dark",
    isLight: theme === "light",
  };
};
