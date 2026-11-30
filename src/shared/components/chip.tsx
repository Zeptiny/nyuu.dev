import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

/** A filter: a quiet word with its count, underlined while it's the one chosen. */
export function Chip({
  active,
  count,
  children,
  className,
  ...props
}: ComponentProps<"button"> & { active: boolean; count?: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        "flex cursor-pointer items-baseline gap-1.5 border-0 border-b-[1.5px] bg-transparent px-0 pt-1.5 pb-1 text-14 transition-colors",
        active ? "border-ink text-ink" : "border-transparent text-faint hover:text-muted",
        className,
      )}
      {...props}
    >
      {children}
      {count !== undefined && <span className="font-mono text-11 opacity-70">{count}</span>}
    </button>
  );
}
