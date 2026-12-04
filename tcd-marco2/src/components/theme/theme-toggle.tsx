"use client";

import { Button } from "@/src/components/ui/button";
import { useTheme } from "./theme-provider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const next = theme === "dark" ? "claro" : "escuro";

  return (
    <Button variant="secondary" size="sm" onClick={toggleTheme} aria-label={`Ativar tema ${next}`}>
      <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
      <span className="hidden sm:inline">Tema {next}</span>
    </Button>
  );
}
