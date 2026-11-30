import type { ReactNode } from "react";
import { TinyEars } from "@/shared/components/ears";
import { cn } from "@/shared/lib/cn";

type Option<Value extends string> = { value: Value; label: ReactNode };

/**
 * Mutually exclusive views as a row of names, like the SDDM users screen: the chosen one in cream
 * under a tiny pair of ears, the others quiet.
 */
export function Segmented<Value extends string>({
  value,
  options,
  onChange,
  label,
  className,
}: {
  value: Value;
  options: readonly Option<Value>[];
  onChange: (value: Value) => void;
  /** Accessible name for the group. */
  label: string;
  className?: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn("flex flex-wrap gap-x-[clamp(20px,4vw,44px)]", className)}
    >
      {options.map((option) => {
        const on = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(option.value)}
            className={cn(
              "perk-pick cursor-pointer border-0 bg-transparent px-0.5 pt-3.5 pb-3 font-display text-[clamp(16px,2vw,19px)] whitespace-nowrap transition-colors",
              on ? "text-ink" : "text-faint hover:text-muted",
            )}
          >
            <TinyEars />
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
