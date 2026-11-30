"use client";

import { Moon, Sun, SunMoon } from "lucide-react";
import { MODES, setMode, useTheme, type Mode } from "@/shared/lib/theme";

const ICON = { system: SunMoon, light: Sun, dark: Moon } satisfies Record<Mode, unknown>;

/** Steps through system, light and dark; the icon shows the mode in use. */
export function ThemeToggle({ labels }: { labels: Record<Mode, string> & { switchTo: string } }) {
  const { mode } = useTheme();
  const next = MODES[(MODES.indexOf(mode) + 1) % MODES.length] ?? "system";
  const Icon = ICON[mode];
  return (
    <button
      type="button"
      onClick={() => setMode(next)}
      aria-label={labels.switchTo.replace("{mode}", labels[next])}
      title={labels[mode]}
      className="inline-flex size-[38px] cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-faint transition-colors hover:bg-hover hover:text-ink"
    >
      <Icon aria-hidden strokeWidth={1.5} className="size-5" />
    </button>
  );
}
