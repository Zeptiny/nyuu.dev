"use client";

import { type CSSProperties, useEffect, useRef } from "react";
import { clamp01 } from "@/shared/lib/perk";

/**
 * The line under the header, as the boot splash's progress: it lights from the middle out as the
 * page scrolls, and is whole at the end of the page. It also lights the section titles' part of
 * their line as each scrolls in (.perk-head.pre in styles.css); titles already in view, or with
 * reduced motion, start lit.
 */
export function BootLine() {
  const lit = useRef<HTMLElement>(null);

  useEffect(() => {
    let pending = false;
    const update = () => {
      pending = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      lit.current?.style.setProperty("--p", String(max > 0 ? clamp01(window.scrollY / max) : 1));
    };
    const onScroll = () => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const heads = reduce
      ? []
      : [...document.querySelectorAll<HTMLElement>(".perk-head")].filter(
          (head) => head.getBoundingClientRect().top > window.innerHeight,
        );
    for (const head of heads) head.classList.add("pre");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.remove("pre");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    for (const head of heads) observer.observe(head);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observer.disconnect();
      for (const head of heads) head.classList.remove("pre");
    };
  }, []);

  return (
    <div aria-hidden className="relative h-(--lw) bg-track transition-colors duration-900">
      <i
        ref={lit}
        style={{ "--p": 0 } as CSSProperties}
        className="absolute inset-0 origin-center scale-x-(--p) bg-ink transition-[scale,background-color] duration-200 ease-linear"
      />
    </div>
  );
}
