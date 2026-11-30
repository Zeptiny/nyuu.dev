import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

/** The prompt's field: a pill with a cream edge and a quiet warm interior, ink inside. */
const controlClass =
  "w-full rounded-full border-[1.5px] border-ink bg-field px-[18px] text-15 text-field-ink outline-none transition-colors placeholder:text-field-ink/45 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-acc disabled:opacity-60 aria-invalid:border-acc";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(controlClass, "h-[42px]", className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        controlClass,
        "min-h-[124px] resize-y rounded-[21px] py-3 leading-[1.5]",
        className,
      )}
      {...props}
    />
  );
}

/** The prompt's text: under the field, as Plymouth sets it under the passphrase. */
export function Label({ className, ...props }: ComponentProps<"label">) {
  return <label className={cn("text-13 text-muted", className)} {...props} />;
}
