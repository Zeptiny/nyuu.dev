import { ArrowRight, ArrowUpRight } from "lucide-react";
import { DISCORD, EMAIL, GITHUB } from "@/content/site";
import { ContactForm } from "@/features/contact/contact-form";
import { type Dictionary, fill } from "@/i18n/dictionaries";
import { languageInfo, type Language } from "@/i18n/languages";
import { PageSection } from "@/shared/components/page";
import { Button } from "@/shared/ui/button";

/** Public, so it's set at build time (.env.production). */
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || null;

/** The form, set as the boot splash's passphrase prompt, and the direct ways in under it. */
export function Contact({ language, t }: { language: Language; t: Dictionary }) {
  const methods = [
    { name: t.contact.email, value: EMAIL, href: `mailto:${EMAIL}`, action: t.contact.send },
    { name: t.contact.github, value: GITHUB.handle, href: GITHUB.url, action: t.contact.open },
    { name: t.contact.discord, value: DISCORD.handle, href: DISCORD.url, action: t.contact.open },
  ];
  const errors = Object.fromEntries(
    Object.entries(t.contact.form.errors).map(([code, message]) => [
      code,
      fill(message, { email: EMAIL }),
    ]),
  ) as typeof t.contact.form.errors;

  return (
    <PageSection id="contact" title={t.contact.title} note={t.contact.note}>
      <ContactForm
        language={language}
        turnstileLanguage={languageInfo(language).turnstile}
        siteKey={SITE_KEY}
        labels={{ ...t.contact.form, errors }}
      />
      <div className="flex flex-col gap-5 pt-[clamp(24px,4vw,40px)]">
        <h3 className="m-0 text-15 font-normal text-muted">{t.contact.methods}</h3>
        <ul className="m-0 grid list-none grid-cols-1 gap-x-8 gap-y-6 p-0 md:grid-cols-3">
          {methods.map((method) => {
            const external = !method.href.startsWith("mailto:");
            const Arrow = external ? ArrowUpRight : ArrowRight;
            return (
              <li
                key={method.name}
                className="flex min-w-0 flex-col items-start gap-1 border-t-[1.5px] border-rule pt-5"
              >
                <span className="text-13 text-muted">{method.name}</span>
                <span className="max-w-full font-display text-19 [overflow-wrap:anywhere]">
                  {method.value}
                </span>
                <Button asChild size="sm" className="mt-3">
                  <a
                    href={method.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    aria-label={`${method.action}: ${method.name}`}
                  >
                    {method.action}
                    <Arrow aria-hidden />
                  </a>
                </Button>
              </li>
            );
          })}
        </ul>
      </div>
    </PageSection>
  );
}
