import { createContext, useContext, useEffect, useMemo, useState } from "react";

const ThemeContext = createContext(null);
const DARK_MODE_KEY = "northstar-dark-mode";

function readDarkMode() {
  const saved = localStorage.getItem(DARK_MODE_KEY);
  if (saved !== null) return saved === "true";
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
}

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(readDarkMode);

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? "dark" : "light";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", darkMode ? "#171c19" : "#758779");
    localStorage.setItem(DARK_MODE_KEY, String(darkMode));
  }, [darkMode]);

  const value = useMemo(() => ({
    darkMode,
    toggleDarkMode: () => setDarkMode((current) => !current),
  }), [darkMode]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemeMode() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useThemeMode must be used within ThemeProvider");
  return context;
}
