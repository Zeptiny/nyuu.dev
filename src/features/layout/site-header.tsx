import { LABS_PATH } from "@/content/labs";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, type Language } from "@/i18n/languages";
import { BootLine } from "@/shared/components/boot-line";
import { Brand } from "@/shared/components/brand";
import { LanguageSelect } from "@/shared/components/language-select";
import { PerkMark } from "@/shared/components/perk-mark";
import { ThemeToggle } from "@/shared/components/theme-toggle";
import { NavLinks } from "@/features/layout/nav-links";

/**
 * The wordmark home under the Perk mark, the home page's sections, and the language and theme, over
 * the line that lights as the page scrolls, with the labs page among the sections. Below lg they take
 * a row of their own.
 * `path` is the page within a language ("" for the home page); the language menu stays on it.
 * `current` is the section a page belongs to, when it isn't the home page.
 */
export function SiteHeader({
  language,
  path = "",
  current,
  t,
}: {
  language: Language;
  path?: string;
  current?: string;
  t: Dictionary;
}) {
  // The home page's address before each anchor, so the links work from a project's page too; on
  // the home page itself they only scroll.
  const home = localePath(language);
  const anchor = (id: string, label: string) => ({ id, label, href: `${home}#${id}` });
  // Labs is a page of its own; the rest are sections of the home page.
  const sections = [
    anchor("services", t.nav.services),
    anchor("projects", t.nav.projects),
    { id: "labs", label: t.nav.labs, href: localePath(language, LABS_PATH) },
    anchor("stack", t.nav.stack),
    anchor("education", t.nav.education),
    anchor("contact", t.nav.contact),
  ];
  return (
    <header className="sticky top-0 z-30 bg-bg transition-colors duration-900">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center gap-x-8 px-4 pt-2 sm:px-10">
        <a
          href={home}
          aria-label={t.nav.home}
          className="flex flex-col items-center gap-[3px] rounded-lg py-1.5 hover:opacity-100"
        >
          <PerkMark variant="nav" rest={7} className="h-5 w-[132px]" />
          <Brand />
        </a>
        <NavLinks
          links={sections}
          label={t.nav.label}
          current={current}
          className="max-lg:order-last max-lg:-mx-1 max-lg:w-[calc(100%+8px)] max-lg:px-1 lg:flex-1"
        />
        <div className="ml-auto flex items-center gap-1">
          <LanguageSelect current={language} path={path} label={t.language.label} />
          <ThemeToggle labels={t.theme} />
        </div>
      </div>
      <BootLine />
    </header>
  );
}
