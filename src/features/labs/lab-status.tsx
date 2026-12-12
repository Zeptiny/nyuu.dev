import type { LabStatus } from "@/content/labs";
import type { Dictionary } from "@/i18n/dictionaries";
import { Badge, type BadgeTone } from "@/shared/ui/badge";

/** A released model's dot is steady; one under way breathes, as a project in development does. */
const STATUS: Record<LabStatus, { tone: BadgeTone; breathe: boolean }> = {
  released: { tone: "ink", breathe: false },
  research: { tone: "accent", breathe: true },
};

/** Where a model stands, as a word beside a dot. */
export function LabStatusBadge({
  status,
  t,
  className,
}: {
  status: LabStatus;
  t: Dictionary;
  className?: string;
}) {
  return (
    <Badge {...STATUS[status]} className={className}>
      {t.labs.status[status]}
    </Badge>
  );
}
