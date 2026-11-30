import { STACK } from "@/content/stack";
import type { Dictionary } from "@/i18n/dictionaries";
import { TinyEars } from "@/shared/components/ears";
import { PageSection } from "@/shared/components/page";

/**
 * Each category on a hairline, its tools beside it as a row of names; the one under the pointer
 * gets the tiny ears. On a phone the tools go under the category.
 */
export function Stack({ t }: { t: Dictionary }) {
  return (
    <PageSection id="stack" title={t.stack.title} note={t.stack.note}>
      <dl className="m-0 grid grid-cols-1 border-b-[1.5px] border-rule md:grid-cols-[220px_minmax(0,1fr)]">
        {STACK.map(({ category, items }) => (
          <div key={category} className="contents">
            <dt className="flex items-baseline gap-2 border-t-[1.5px] border-rule pt-5 text-14 text-muted md:pb-5">
              {t.stack.categories[category]}
              <span className="font-mono text-11 text-faint">{items.length}</span>
            </dt>
            <dd className="m-0 flex flex-wrap gap-x-7 pb-3 md:border-t-[1.5px] md:border-rule md:pt-2">
              {items.map((name) => (
                <span
                  key={name}
                  className="perk-pick perk-hover px-px pt-3 pb-2.5 font-display text-19 text-muted transition-colors hover:text-ink"
                >
                  <TinyEars />
                  {name}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </PageSection>
  );
}
