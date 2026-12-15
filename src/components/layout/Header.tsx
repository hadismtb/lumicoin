import SegmentedControl from "@/components/ui/SegmentedControl";
import { useTheme, type Theme } from "@/hooks/useTheme";

const themeOptions: { value: Theme; label: string }[] = [
  { value: "dark", label: "Dark" },
  { value: "light", label: "Light" },
];

export default function Header() {
  const { theme, setTheme } = useTheme();

  return (
    <header className="flex items-center gap-3 border-b border-border px-8 py-4">
      <button
        type="button"
        className="flex w-full max-w-md items-center justify-between rounded-[10px] border border-border bg-card px-3.5 py-2.5 text-sm text-muted hover:text-foreground transition-colors"
      >
        <span>Search coins…</span>
        <kbd className="rounded border border-border px-1.5 text-xs">
          Ctrl K
        </kbd>
      </button>

      <div className="ms-auto">
        <SegmentedControl
          ariaLabel="Theme"
          options={themeOptions}
          value={theme}
          onChange={setTheme}
        />
      </div>
    </header>
  );
}
