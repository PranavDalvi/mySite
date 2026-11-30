import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../hooks/useTheme";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      title={isLight ? "Switch to dark mode" : "Switch to light mode"}
      className="p-2 rounded-xl text-ink-muted bg-surface/80 border border-line hover:bg-line/20 hover:border-accent/50 hover:text-ink transition-all cursor-pointer inline-flex items-center justify-center min-w-[38px] min-h-[38px]"
    >
      {isLight ? (
        <Moon size={16} className="text-accent" />
      ) : (
        <Sun size={16} className="text-accent-soft" />
      )}
    </button>
  );
}
