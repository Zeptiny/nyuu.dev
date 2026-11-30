"use client";

import { Download } from "lucide-react";
import { useState } from "react";
import { EDUCATION_KINDS, type EducationCategory, type EducationKind } from "@/content/education";
import { Chip } from "@/shared/components/chip";
import { Segmented } from "@/shared/components/segmented";
import { Badge } from "@/shared/ui/badge";

export type EducationRow = {
  id: string;
  kind: EducationKind;
  category: EducationCategory;
  categoryLabel: string;
  title: string;
  description: string;
  duration: string | null;
  year: number;
  status: "ongoing" | "completed" | null;
  certificate: { href: string; label: string } | null;
};

type Labels = {
  kinds: Record<EducationKind | "label", string>;
  categories: { label: string; all: string };
  status: Record<"ongoing" | "completed", string>;
  download: string;
  empty: string;
};

/**
 * Every entry of one kind, narrowed to a category when the kind spans more than one: the kinds as a
 * row of names, the categories as quiet filters under it, and each entry with its facts on the
 * right (under it on a phone).
 */
export function EducationExplorer({ rows, labels }: { rows: EducationRow[]; labels: Labels }) {
  const [kind, setKind] = useState<EducationKind>("course");
  const [category, setCategory] = useState<EducationCategory | null>(null);

  const ofKind = rows.filter((row) => row.kind === kind);
  const categories = [...new Set(ofKind.map((row) => row.category))];
  const shown = ofKind.filter((row) => category === null || row.category === category);
  const count = (of: EducationKind) => rows.filter((row) => row.kind === of).length;

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <Segmented
        label={labels.kinds.label}
        value={kind}
        onChange={(next) => {
          setKind(next);
          setCategory(null);
        }}
        options={EDUCATION_KINDS.map((value) => ({
          value,
          label: (
            <>
              {labels.kinds[value]}{" "}
              <span className="font-sans text-12 opacity-70">{count(value)}</span>
            </>
          ),
        }))}
      />
      {categories.length > 1 && (
        <div
          role="group"
          aria-label={labels.categories.label}
          className="flex flex-wrap gap-x-5 gap-y-1"
        >
          <Chip active={category === null} count={ofKind.length} onClick={() => setCategory(null)}>
            {labels.categories.all}
          </Chip>
          {categories.map((value) => (
            <Chip
              key={value}
              active={category === value}
              count={ofKind.filter((row) => row.category === value).length}
              onClick={() => setCategory(value)}
            >
              {ofKind.find((row) => row.category === value)?.categoryLabel}
            </Chip>
          ))}
        </div>
      )}

      {shown.length === 0 ? (
        <p className="m-0 mt-5 border-y-[1.5px] border-rule py-7 text-14 text-muted">
          {labels.empty}
        </p>
      ) : (
        <ul className="m-0 mt-5 list-none border-b-[1.5px] border-rule p-0">
          {shown.map((row) => (
            <li
              key={row.id}
              className="grid grid-cols-1 gap-x-10 gap-y-2.5 border-t-[1.5px] border-rule py-[22px] sm:grid-cols-[minmax(0,1fr)_auto]"
            >
              <div className="min-w-0">
                <h3 className="m-0 font-display text-18 leading-[1.4] font-medium tracking-[0.01em] text-balance">
                  {row.title}
                </h3>
                <p className="m-0 mt-1.5 text-14 leading-[1.55] text-pretty text-faint">
                  {row.description}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-[18px] gap-y-1.5 font-mono text-12 whitespace-nowrap text-faint tabular-nums sm:flex-col sm:flex-nowrap sm:items-end">
                {row.status && (
                  <Badge
                    tone={row.status === "ongoing" ? "accent" : "neutral"}
                    breathe={row.status === "ongoing"}
                    className="text-muted"
                  >
                    {labels.status[row.status]}
                  </Badge>
                )}
                <span>
                  {[row.categoryLabel, row.duration, row.year].filter(Boolean).join(" · ")}
                </span>
                {row.certificate && <CertificateLink {...row.certificate} text={labels.download} />}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function CertificateLink({ href, label, text }: { href: string; label: string; text: string }) {
  return (
    <a
      href={href}
      download
      aria-label={label}
      className="inline-flex items-center gap-1 text-muted underline decoration-rule2 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink hover:opacity-100"
    >
      <Download aria-hidden strokeWidth={1.5} className="size-3.5" />
      {text}
    </a>
  );
}
