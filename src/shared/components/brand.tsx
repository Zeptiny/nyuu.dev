import { cn } from "@/shared/lib/cn";

/**
 * The wordmark, set as the boot splash sets "Nyuu Labs": the name in Comfortaa Regular and ".dev"
 * in Light. The header puts the Perk mark over it.
 */
export function Brand({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-display text-18 leading-none font-normal tracking-[0.035em] whitespace-nowrap",
        className,
      )}
    >
      nyuu<span className="font-light">.dev</span>
    </span>
  );
}

/** A title in the wordmark's rule: the first word in Regular, the rest in Light. */
export function Wordmark({ text }: { text: string }) {
  const space = text.indexOf(" ");
  if (space < 0) return text;
  return (
    <>
      {text.slice(0, space)} <span className="font-light">{text.slice(space + 1)}</span>
    </>
  );
}
