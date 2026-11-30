import type { ReactNode } from "react";
import { Wordmark } from "@/shared/components/brand";
import { cn } from "@/shared/lib/cn";

/**
 * The line of text under a title, as Plymouth's prompt sits under the field: "Site reliability
 * engineer · Technology enthusiast".
 */
export function Eyebrow({ className, children }: { className?: string; children: ReactNode }) {
  return <p className={cn("m-0 text-16 text-muted", className)}>{children}</p>;
}

/**
 * A block of the page hung from one flat line, its title under the lit part (.perk-head in
 * styles.css) and an optional note beneath. `id` is the in-page anchor the header links to.
 */
export function PageSection({
  id,
  title,
  note,
  children,
}: {
  id: string;
  title: string;
  note?: ReactNode;
  children: ReactNode;
}) {
  const headingId = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="flex min-w-0 scroll-mt-32 flex-col gap-[clamp(32px,4.5vw,52px)]"
    >
      <div className="perk-head flex flex-col gap-2.5">
        <h2
          id={headingId}
          className="m-0 font-display text-[clamp(30px,4vw,42px)] leading-[1.15] font-normal tracking-[0.03em] text-balance"
        >
          <Wordmark text={title} />
        </h2>
        {note && <div className="max-w-[560px] text-15 leading-[1.5] text-muted">{note}</div>}
      </div>
      {children}
    </section>
  );
}

/** A box in a rounded hairline, for what sits beside the page's main text. */
export function Panel({
  label,
  className,
  children,
}: {
  /** Names the panel for screen readers. */
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <aside
      aria-label={label}
      className={cn(
        "flex min-w-0 flex-col gap-4 rounded-[20px] border-[1.5px] border-rule p-5",
        className,
      )}
    >
      {children}
    </aside>
  );
}

type DetailItem = { label: ReactNode; value: ReactNode; mono?: boolean };

/**
 * Labels beside their values: muted words on the left, values right-aligned (mono by default, for
 * figures and identifiers). Empty values show an em dash.
 */
export function KeyValues({ items, className }: { items: DetailItem[]; className?: string }) {
  return (
    <dl className={cn("m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-14", className)}>
      {items.map((item, index) => (
        <div key={index} className="contents">
          <dt className="text-muted">{item.label}</dt>
          <dd
            className={cn(
              "m-0 min-w-0 text-right break-words",
              item.mono !== false && "font-mono text-13",
            )}
          >
            {item.value ?? <span className="text-faint">—</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Names in a quiet mono row split by dots, as the splash sets its bullets: tools, tags. */
export function DotList({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul
      className={cn(
        "m-0 flex list-none flex-wrap p-0 font-mono text-12 text-muted [&>li:not(:last-child)]:after:mx-[0.6em] [&>li:not(:last-child)]:after:text-faint [&>li:not(:last-child)]:after:content-['·']",
        className,
      )}
    >
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
