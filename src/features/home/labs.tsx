import { ArrowRight } from "lucide-react";
import { LABS, LABS_PATH } from "@/content/labs";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, type Language } from "@/i18n/languages";
import { PageSection } from "@/shared/components/page";
import { Button } from "@/shared/ui/button";
import { LabCard } from "@/features/labs/lab-card";

/** The models and the research under way, each a card, and the way to the labs page. */
export function Labs({ language, t }: { language: Language; t: Dictionary }) {
  return (
    <PageSection id="labs" title={t.labs.title} note={t.labs.section.note}>
      <div className="grid grid-cols-1 gap-x-12 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {LABS.map((lab) => (
          <LabCard key={lab.id} lab={lab} language={language} t={t} />
        ))}
      </div>
      <div>
        <Button asChild>
          <a href={localePath(language, LABS_PATH)}>
            {t.labs.section.more}
            <ArrowRight aria-hidden />
          </a>
        </Button>
      </div>
    </PageSection>
  );
}
