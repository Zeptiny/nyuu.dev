import { Mail } from "lucide-react";
import { MARKS } from "@/content/marks";
import { DISCORD, EMAIL, GITHUB } from "@/content/site";
import type { Dictionary } from "@/i18n/dictionaries";
import { Brand } from "@/shared/components/brand";
import { Logo } from "@/shared/ui/logo";

const LINK =
  "inline-flex size-[38px] items-center justify-center rounded-full transition-colors hover:text-ink hover:opacity-100";

/** The end frame: the wordmark over a faint line, the ways in, and the year. */
export function SiteFooter({ t }: { t: Dictionary }) {
  return (
    <footer className="flex flex-col items-center px-4 pt-[clamp(96px,12vw,160px)] pb-10 text-center sm:px-10">
      <Brand className="text-34 tracking-[1.2px]" />
      <span aria-hidden className="mt-[18px] block h-(--lw) w-[min(100%,300px)] bg-track" />
      <nav
        aria-label={t.footer.label}
        className="mt-16 flex items-center gap-3.5 text-faint [&_svg]:size-[19px]"
      >
        <a
          href={GITHUB.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.contact.github}
          className={LINK}
        >
          <Logo paths={MARKS.github} />
        </a>
        <span aria-hidden className="size-[3px] rounded-full bg-faint" />
        <a
          href={DISCORD.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.contact.discord}
          className={LINK}
        >
          <Logo paths={MARKS.discord} />
        </a>
        <span aria-hidden className="size-[3px] rounded-full bg-faint" />
        <a href={`mailto:${EMAIL}`} aria-label={`${t.contact.email}: ${EMAIL}`} className={LINK}>
          <Mail aria-hidden strokeWidth={1.5} />
        </a>
      </nav>
      <p className="m-0 mt-4 text-13 text-faint">
        © {new Date().getFullYear()} nyuu.dev · {t.footer.rights}
      </p>
    </footer>
  );
}
