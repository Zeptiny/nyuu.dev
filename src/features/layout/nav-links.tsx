"use client";

import { useEffect, useState } from "react";
import { TinyEars } from "@/shared/components/ears";
import { cn } from "@/shared/lib/cn";

type NavLink = { id: string; href: string; label: string };

/**
 * The header's section links, as the SDDM users row: the section in view is the chosen name, in
 * cream under a tiny pair of ears. `current` fixes the choice on a page without those sections (a
 * project's page is in Projects).
 */
export function NavLinks({
  links,
  label,
  current,
  className,
}: {
  links: NavLink[];
  label: string;
  current?: string;
  className?: string;
}) {
  const [active, setActive] = useState<string | null>(current ?? null);
  const ids = links.map((link) => link.id).join(" ");

  useEffect(() => {
    if (current) return;
    const known = ids.split(" ");
    // Every section of the page, so the hero, which has no link, clears the choice.
    const sections = document.querySelectorAll("main section");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting)
            setActive(known.includes(entry.target.id) ? entry.target.id : null);
        }
      },
      { rootMargin: "-42% 0px -52% 0px" },
    );
    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [ids, current]);

  return (
    <nav
      aria-label={label}
      className={cn(
        "[scrollbar-width:none] overflow-x-auto [&::-webkit-scrollbar]:hidden",
        className,
      )}
    >
      <ul className="m-0 flex list-none gap-x-[clamp(18px,2.6vw,32px)] p-0 lg:justify-center">
        {links.map((link) => (
          <li key={link.id}>
            <a
              href={link.href}
              aria-current={active === link.id ? "true" : undefined}
              className="perk-pick block px-0.5 pt-[13px] pb-[11px] font-display text-[14.5px] whitespace-nowrap text-faint transition-colors hover:text-muted hover:opacity-100 aria-[current=true]:text-ink"
            >
              <TinyEars />
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
