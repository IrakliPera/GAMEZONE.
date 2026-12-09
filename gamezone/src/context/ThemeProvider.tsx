import { useEffect, useState } from "react";

import ThemeContext from "./ThemeContext";
import type { Theme } from "./ThemeContext";

interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(() => {
    return localStorage.getItem("gamezone-theme") === "light"
      ? "light"
      : "dark";
  });

  useEffect(() => {
    localStorage.setItem("gamezone-theme", theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
