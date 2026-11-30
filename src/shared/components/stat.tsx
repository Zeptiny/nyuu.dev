import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

type StatItem = { label: ReactNode; value: ReactNode; sub?: ReactNode };

/** A headline figure in the wordmark's face, its label above and a mono note beneath. */
function Stat({ label, value, sub, className }: StatItem & { className?: string }) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <span className="text-13 text-muted">{label}</span>
      <span className="font-display text-[clamp(26px,3vw,34px)] leading-[1.15] font-light tracking-[0.02em] tabular-nums">
        {value}
      </span>
      {sub && <span className="font-mono text-12 text-faint">{sub}</span>}
    </div>
  );
}

/** A row of stats between hairlines, split by hairlines. */
export function StatStrip({ items, className }: { items: StatItem[]; className?: string }) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 border-y-[1.5px] border-rule md:grid-cols-[repeat(var(--n),minmax(0,1fr))]",
        className,
      )}
      style={{ "--n": items.length } as CSSProperties}
    >
      {items.map((item, index) => (
        <Stat
          key={index}
          {...item}
          className={cn(
            "py-5 pr-4",
            index > 0 && "md:border-l-[1.5px] md:border-rule md:pl-5",
            index % 2 === 1 && "max-md:border-l-[1.5px] max-md:border-rule max-md:pl-4",
          )}
        />
      ))}
    </div>
  );
}
