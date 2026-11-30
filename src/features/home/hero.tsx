import { educationSummary } from "@/content/education";
import { PROJECTS } from "@/content/projects";
import { DISCORD, EMAIL, GITHUB } from "@/content/site";
import { type Dictionary, fill } from "@/i18n/dictionaries";
import { Wordmark } from "@/shared/components/brand";
import { Eyebrow } from "@/shared/components/page";
import { PerkMark } from "@/shared/components/perk-mark";
import { Button } from "@/shared/ui/button";

/**
 * The boot frame: the Perk mark, its runs growing out as boot progress does, over the greeting set
 * where the splash sets its wordmark; who this is, the way in, and what they're up to now.
 */
export function Hero({ t }: { t: Dictionary }) {
  return (
    <section
      aria-labelledby="hero-title"
      className="flex flex-col items-center pt-[clamp(72px,13vh,150px)] text-center"
    >
      <PerkMark boot rest={0.6} perkOn="[data-perk]" className="w-[min(100%,544px)] [--lw:2px]" />
      <h1 id="hero-title" className="perk-title m-0 font-display leading-[1.12] font-normal">
        <Wordmark text={t.hero.title} />
      </h1>
      <Eyebrow className="mt-6 text-[16.5px]">{t.hero.eyebrow}</Eyebrow>
      <p className="m-0 mt-2.5 max-w-[34em] text-15 leading-[1.6] text-balance text-faint">
        {t.hero.body}
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3.5">
        <Button asChild variant="primary" size="xl" data-perk>
          <a href="#services">{t.hero.seeServices}</a>
        </Button>
        <Button asChild size="xl" data-perk>
          <a href="#contact">{t.hero.contact}</a>
        </Button>
      </div>
      <div className="mt-6 flex flex-wrap justify-center gap-x-[18px] gap-y-1.5 font-mono text-12 text-faint [&_a]:transition-colors [&_a]:hover:text-ink [&_a]:hover:opacity-100">
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <span aria-hidden>·</span>
        <a href={GITHUB.url} target="_blank" rel="noopener noreferrer">
          {GITHUB.url.replace("https://", "")}
        </a>
        <span aria-hidden>·</span>
        <a href={DISCORD.url} target="_blank" rel="noopener noreferrer">
          {DISCORD.url.replace("https://", "")}
        </a>
      </div>
      <Now t={t} />
    </section>
  );
}

/** The degree under way, the course in progress, what's being built, and the certifications. */
function Now({ t }: { t: Dictionary }) {
  const { degree, learning, certifications } = educationSummary();
  const items = [
    degree && {
      label: t.hero.now.studying,
      value: `${t.education.items[degree.id].title} · ${fill(t.hero.now.since, { year: degree.year })}`,
    },
    learning && { label: t.hero.now.learning, value: t.education.items[learning.id].title },
    PROJECTS.length > 0 && {
      label: t.hero.now.building,
      value: PROJECTS.map((project) => project.name).join(" · "),
    },
    certifications.length > 0 && {
      label: t.hero.now.certified,
      value: certifications.map((entry) => t.education.items[entry.id].title).join(" · "),
    },
  ].filter((item) => !!item);
  return (
    <dl
      aria-label={t.hero.now.label}
      className="m-0 mt-[clamp(56px,8vh,88px)] grid w-full max-w-[920px] grid-cols-1 gap-x-8 gap-y-5 border-t-(length:--lw) border-track pt-6 sm:grid-cols-2 lg:grid-cols-4"
    >
      {items.map((item) => (
        <div key={item.label} className="flex min-w-0 flex-col gap-1">
          <dt className="text-12 text-faint">{item.label}</dt>
          <dd className="m-0 font-display text-15 leading-[1.45] text-pretty text-muted">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
