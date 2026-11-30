import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

export type BadgeTone = "neutral" | "ink" | "accent" | "warning" | "danger";

const TONE_COLOR: Record<BadgeTone, string> = {
  neutral: "var(--faint)",
  ink: "var(--ink)",
  accent: "var(--acc)",
  warning: "var(--warn)",
  danger: "var(--bad)",
};

/** A small dot in the tone's color; `breathe` for something under way. */
export function Dot({
  color,
  breathe = false,
  className,
}: {
  color: string;
  breathe?: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block size-[7px] shrink-0 rounded-full",
        breathe && "perk-breathe",
        className,
      )}
      style={{ background: color }}
    />
  );
}

/** A status: a dot beside the word. The word carries the meaning; the dot only repeats it. */
export function Badge({
  className,
  tone = "neutral",
  breathe = false,
  children,
  ...props
}: ComponentProps<"span"> & { tone?: BadgeTone | null; breathe?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2 whitespace-nowrap", className)} {...props}>
      <Dot color={TONE_COLOR[tone ?? "neutral"]} breathe={breathe} />
      {children}
    </span>
  );
}
