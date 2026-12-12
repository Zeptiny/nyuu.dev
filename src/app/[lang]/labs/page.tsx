import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LABS_PATH } from "@/content/labs";
import { LabsPage } from "@/features/labs/labs-page";
import { SiteFooter } from "@/features/layout/site-footer";
import { SiteHeader } from "@/features/layout/site-header";
import { getDictionary } from "@/i18n/dictionaries";
import { isLanguage } from "@/i18n/languages";
import { pageMetadata } from "@/i18n/metadata";

type Params = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) return {};
  const t = getDictionary(lang);
  return pageMetadata(lang, {
    path: LABS_PATH,
    title: t.labs.meta.title,
    description: t.labs.meta.description,
  });
}

/** The models and research, in each language, rendered at build time. */
export default async function Labs({ params }: Params) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  const t = getDictionary(lang);
  return (
    <div className="min-h-dvh">
      <SiteHeader language={lang} path={LABS_PATH} current="labs" t={t} />
      <main className="mx-auto flex max-w-[1120px] flex-col gap-[clamp(96px,11vw,144px)] px-4 pt-8 sm:px-10 sm:pt-10">
        <LabsPage t={t} />
      </main>
      <SiteFooter t={t} />
    </div>
  );
}
