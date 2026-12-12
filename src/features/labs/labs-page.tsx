import { ArrowUpRight } from "lucide-react";
import { type Lab, LABS, LABS_REPO, type LabStatus } from "@/content/labs";
import { type Dictionary, fill } from "@/i18n/dictionaries";
import { Wordmark } from "@/shared/components/brand";
import { EdgeEars } from "@/shared/components/ears";
import { ExternalLink } from "@/shared/components/external-link";
import { DotList, Eyebrow, KeyValues, PageSection } from "@/shared/components/page";
import { Badge, type BadgeTone } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";

/** A released model's dot is steady; one under way breathes, as a project in development does. */
const STATUS: Record<LabStatus, { tone: BadgeTone; breathe: boolean }> = {
  released: { tone: "ink", breathe: false },
  research: { tone: "accent", breathe: true },
};

/** The labs page: what it is and the repository, the models that are out, and the work under way. */
export function LabsPage({ t }: { t: Dictionary }) {
  const released = LABS.filter((lab) => lab.status === "released");
  const underWay = LABS.filter((lab) => lab.status !== "released");
  return (
    <>
      <section aria-labelledby="labs-title" className="flex flex-col gap-5">
        <Eyebrow>{t.labs.eyebrow}</Eyebrow>
        <h1
          id="labs-title"
          className="m-0 font-display text-[clamp(44px,7vw,68px)] leading-[1.05] font-normal tracking-[0.02em]"
        >
          <Wordmark text={t.labs.title} />
        </h1>
        <p className="m-0 max-w-[620px] text-17 leading-[1.6] text-pretty text-muted">
          {t.labs.lead}
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button asChild variant="primary" size="xl">
            <a href={LABS_REPO} target="_blank" rel="noopener noreferrer">
              {t.labs.repo}
              <ArrowUpRight aria-hidden />
            </a>
          </Button>
        </div>
      </section>

      <PageSection id="models" title={t.labs.models.title} note={t.labs.models.note}>
        <div className="flex flex-col gap-y-16">
          {released.map((lab) => (
            <LabEntry key={lab.id} lab={lab} t={t} />
          ))}
        </div>
      </PageSection>

      {underWay.length > 0 && (
        <PageSection id="research" title={t.labs.research.title} note={t.labs.research.note}>
          <div className="flex flex-col gap-y-16">
            {underWay.map((lab) => (
              <LabEntry key={lab.id} lab={lab} t={t} />
            ))}
          </div>
        </PageSection>
      )}
    </>
  );
}

/**
 * One model under a hairline that lights, with its ears, under the pointer: what it is and what
 * stands out on the left, the facts beside them, and its folder in the labs repository.
 */
function LabEntry({ lab, t }: { lab: Lab; t: Dictionary }) {
  const text = t.labs.items[lab.id];
  const titleId = `${lab.id}-title`;
  return (
    <article
      id={lab.id}
      aria-labelledby={titleId}
      className="perk-edge group relative grid min-w-0 scroll-mt-32 grid-cols-1 gap-x-14 gap-y-7 border-t-[1.5px] border-rule pt-6 md:grid-cols-[minmax(0,1fr)_minmax(0,340px)]"
    >
      <EdgeEars />
      <div className="flex min-w-0 flex-col gap-3.5">
        <span className="font-mono text-12 text-faint">{text.kind}</span>
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
          <h3 id={titleId} className="m-0 font-display text-28 font-normal tracking-[0.02em]">
            {lab.name}
          </h3>
          <Badge {...STATUS[lab.status]} className="font-mono text-12 text-muted">
            {t.labs.status[lab.status]}
          </Badge>
        </div>
        <p className="m-0 max-w-[64ch] text-15 leading-[1.65] text-pretty text-muted">
          {text.description}
        </p>
        <ul className="m-0 flex max-w-[64ch] list-none flex-col gap-2 p-0">
          {text.highlights.map((highlight) => (
            <li
              key={highlight}
              className="relative pl-5 text-14 leading-[1.6] text-pretty text-faint before:absolute before:left-0 before:text-rule2 before:content-['—']"
            >
              {highlight}
            </li>
          ))}
        </ul>
        {lab.source && (
          <div className="flex flex-wrap gap-2 pt-2">
            <Button asChild size="sm">
              <a href={lab.source} target="_blank" rel="noopener noreferrer">
                {t.labs.files}
                <ArrowUpRight aria-hidden />
              </a>
            </Button>
          </div>
        )}
      </div>
      <div
        role="group"
        aria-label={fill(t.labs.glance, { name: lab.name })}
        className="flex min-w-0 flex-col gap-4 self-start"
      >
        <KeyValues
          items={[
            {
              label: t.labs.base,
              value: <ExternalLink href={lab.base.url}>{lab.base.name}</ExternalLink>,
            },
            ...text.facts.map((fact) => ({ label: fact.label, value: fact.value })),
          ]}
        />
        {lab.formats && (
          <div className="flex flex-col gap-2 border-t-[1.5px] border-rule pt-4">
            <span className="text-13 text-muted">{t.labs.formats}</span>
            <DotList items={lab.formats} />
          </div>
        )}
      </div>
    </article>
  );
}
