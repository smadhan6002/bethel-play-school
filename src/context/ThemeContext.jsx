import { createContext, useContext, useState, useEffect, useCallback } from "react";

// ============================================================
//  THEME CONTEXT
//  Provides theme state ("light" | "dark") and toggleTheme().
//  Persists selection in localStorage.
//  Applies data-theme attribute to <html> element.
//  Default: "light"
// ============================================================

const ThemeContext = createContext(null);

const STORAGE_KEY = "blossom_bud_theme";

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "dark" || saved === "light") return saved;
  } catch {
    // localStorage not available
  }
  return "light";
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);

  // Apply data-theme to <html> whenever theme changes
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // localStorage not available
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "light" ? "dark" : "light"));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * useTheme() — hook for theme-aware components.
 *
 * Returns:
 *   theme       — "light" | "dark"
 *   toggleTheme — function to switch themes
 */
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}
