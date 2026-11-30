import type { ProjectStatus } from "@/content/projects";
import type { Dictionary } from "@/i18n/dictionaries";
import { Badge, type BadgeTone } from "@/shared/ui/badge";

/** A live project's dot is steady; one in development breathes. */
const STATUS: Record<ProjectStatus, { tone: BadgeTone; breathe: boolean }> = {
  live: { tone: "ink", breathe: false },
  development: { tone: "accent", breathe: true },
};

/** Where a project stands, as a word beside a dot. */
export function StatusBadge({
  status,
  t,
  className,
}: {
  status: ProjectStatus;
  t: Dictionary;
  className?: string;
}) {
  return (
    <Badge {...STATUS[status]} className={className}>
      {t.projects.status[status]}
    </Badge>
  );
}
