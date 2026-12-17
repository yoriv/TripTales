import { useTheme } from "../../context/ThemeProvider";
import { copy } from "../../data/copy";
import { Icon } from "./Icon";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const label = theme === "dark" ? copy.theme.light : copy.theme.dark;
  return (
    <button
      type="button"
      className={`icon-btn${className ? ` ${className}` : ""}`}
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      <Icon name={theme === "dark" ? "sun" : "moon"} size={19} />
    </button>
  );
}
