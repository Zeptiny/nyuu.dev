import { ArrowRight, ArrowUpRight } from "lucide-react";
import { type Project, projectPath } from "@/content/projects";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, type Language } from "@/i18n/languages";
import { EdgeEars } from "@/shared/components/ears";
import { DotList } from "@/shared/components/page";
import { Button } from "@/shared/ui/button";
import { StatusBadge } from "@/features/projects/status-badge";

/**
 * A project under a hairline that lights, with its ears, under the pointer. The name links to the
 * project's page and its hit area covers the card; the links off the site sit above it.
 */
export function ProjectCard({
  project,
  language,
  t,
}: {
  project: Project;
  language: Language;
  t: Dictionary;
}) {
  return (
    <article className="perk-edge group relative flex min-w-0 flex-col gap-3.5 border-t-[1.5px] border-rule pt-6">
      <EdgeEars />
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
        <h3 className="m-0 font-display text-28 font-normal tracking-[0.02em]">
          <a
            href={localePath(language, projectPath(project.id))}
            className="inline-flex items-center gap-2 after:absolute after:inset-0 hover:opacity-100"
          >
            {project.name}
            <ArrowRight
              aria-hidden
              strokeWidth={1.5}
              className="size-4 text-faint transition-[translate,color] group-hover:text-ink motion-safe:group-hover:translate-x-0.5"
            />
          </a>
        </h3>
        <StatusBadge status={project.status} t={t} className="font-mono text-12 text-muted" />
      </div>
      <p className="m-0 max-w-[60ch] text-15 leading-[1.6] text-pretty text-muted">
        {t.projects.items[project.id].description}
      </p>
      <div className="relative mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-3 pt-1.5">
        <DotList items={project.tags} />
        {(project.site ?? project.github) && (
          <div className="flex flex-wrap gap-2">
            {project.site && (
              <Button asChild size="sm">
                <a href={project.site} target="_blank" rel="noopener noreferrer">
                  {project.site.replace("https://", "")}
                  <ArrowUpRight aria-hidden />
                </a>
              </Button>
            )}
            {project.github && (
              <Button asChild size="sm">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  {t.projects.github}
                  <ArrowUpRight aria-hidden />
                </a>
              </Button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
