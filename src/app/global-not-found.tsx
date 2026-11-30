import "@fontsource/comfortaa/300.css";
import "@fontsource/comfortaa/400.css";
import "@fontsource/comfortaa/500.css";
import "@fontsource/noto-sans/400.css";
import "@/app/styles.css";
import type { Metadata } from "next";
import Link from "next/link";
import { BOOT_SCRIPT } from "@/app/boot-script";
import { Brand } from "@/shared/components/brand";
import { Eyebrow } from "@/shared/components/page";
import { PerkMark } from "@/shared/components/perk-mark";
import { Button } from "@/shared/ui/button";

export const metadata: Metadata = {
  title: "Not found · nyuu.dev",
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
};

/**
 * Any address no page matches. It renders outside app/[lang], so it brings its own styles and the
 * boot script for the theme; with no language in the address, it's in English.
 */
export default function GlobalNotFound() {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
      </head>
      <body>
        <div className="flex min-h-dvh flex-col">
          <header className="flex justify-center border-b-(length:--lw) border-track px-4 py-3 sm:px-10">
            <Link
              href="/"
              aria-label="nyuu.dev, home"
              className="flex flex-col items-center gap-[3px] hover:opacity-100"
            >
              <PerkMark variant="nav" loop={false} className="h-5 w-[132px]" />
              <Brand />
            </Link>
          </header>
          <main className="flex flex-1 items-center justify-center px-4 py-14 text-center sm:py-20">
            <div className="flex w-full max-w-sm flex-col items-center gap-5">
              <Eyebrow className="font-mono text-13">404</Eyebrow>
              <h1 className="m-0 font-display text-34 font-normal tracking-[0.02em]">
                Nothing <span className="font-light">here</span>
              </h1>
              <p className="m-0 text-15 leading-[1.6] text-muted">
                This address doesn’t match any page. It may have moved, or the link has a typo.
              </p>
              <Button asChild variant="primary" size="lg" className="mt-2">
                <Link href="/">Back to nyuu.dev</Link>
              </Button>
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
