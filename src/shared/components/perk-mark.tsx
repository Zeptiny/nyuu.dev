"use client";

import { type Ref, useEffect, useImperativeHandle, useRef } from "react";
import { cn } from "@/shared/lib/cn";
import {
  BROW,
  clamp01,
  FLATTEN,
  HALF,
  linePath,
  LOOP_SECONDS,
  PERK_LIFT,
  type Pose,
  poseAt,
  REST,
  smoother,
  TRACK_PATH,
} from "@/shared/lib/perk";

/** What a reactive mark answers to, like the boot splash at the disk passphrase. */
export type PerkHandle = {
  /** A key press: a small perk of both ears that fades. */
  perk: (amount?: number) => void;
  /** A deleted character: the right ear dips about a pixel. */
  dip: () => void;
  /** A wrong passphrase: the ears ease to rest, lie back, and come up again. */
  fail: () => void;
};

/**
 * The view box, in the splash's units: "frame" is the boot splash's composition (the full line,
 * 320 × 54 with room for the ears to perk), "nav" the header's small mark over the wordmark.
 */
const VIEW_BOX = { frame: "-160 -50 320 54", nav: "-152 -42 304 45" };

/** Boot progress: uneven like Plymouth's estimate from the last boot's timings, never going back. */
const BOOT = [
  [0, 0],
  [0.16, 0.1],
  [0.3, 0.16],
  [0.46, 0.44],
  [0.6, 0.5],
  [0.78, 0.82],
  [1, 1],
] as const;
const BOOT_SECONDS = 2.2;

function bootProgress(u: number): number {
  let previous: readonly [number, number] = [0, 0];
  for (const point of BOOT) {
    const [u0, v0] = previous;
    const [u1, v1] = point;
    if (u <= u1 && u1 > u0) return v0 + (v1 - v0) * smoother((u - u0) / (u1 - u0));
    previous = point;
  }
  return 1;
}

/** A wrong passphrase: to rest, laid back, held, back up, and the loop resumes (the script's timings). */
const FAIL = { rest: 0.23, down: 0.17, hold: 0.6, up: 0.8, resume: 0.4 };

type State = {
  t: number;
  playing: boolean;
  grow: number;
  growT: number | null;
  perkX: number;
  dipR: number;
  flat: number;
  motion: number;
  failT: number | null;
  visible: boolean;
};

/**
 * The Ears Perk mark (shared/lib/perk.ts): the line with its ears, looping the boot splash's 2 s
 * perk with `rest` seconds of stillness after each loop. `boot` grows the flat runs out from the
 * head on load, as boot progress does. `perkOn` is a selector for elements in the same section that
 * give the ears a small perk when the pointer reaches them. Without JavaScript, or with reduced
 * motion, the line stands at rest.
 */
export function PerkMark({
  variant = "frame",
  loop = true,
  rest = 0,
  boot = false,
  perkOn,
  className,
  ref,
}: {
  variant?: keyof typeof VIEW_BOX;
  loop?: boolean;
  rest?: number;
  boot?: boolean;
  perkOn?: string;
  className?: string;
  ref?: Ref<PerkHandle>;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const litRef = useRef<SVGPathElement>(null);
  const trackRef = useRef<SVGPathElement>(null);
  const state = useRef<State>({
    t: 0,
    playing: false,
    grow: boot ? 0 : 1,
    growT: null,
    perkX: 0,
    dipR: 0,
    flat: 0,
    motion: 1,
    failT: null,
    visible: true,
  });

  useImperativeHandle(
    ref,
    () => ({
      perk(amount = 0.28) {
        const s = state.current;
        s.perkX = Math.min(0.9, s.perkX + amount);
      },
      dip() {
        const s = state.current;
        s.dipR = Math.min(0.08, s.dipR + 0.04);
      },
      fail() {
        const s = state.current;
        s.failT = 0;
        s.perkX = 0;
      },
    }),
    [],
  );

  useEffect(() => {
    const svg = svgRef.current;
    const lit = litRef.current;
    const track = trackRef.current;
    if (!svg || !lit || !track) return;
    const s = state.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    s.playing = loop && !reduce;
    if (boot && s.grow < 1) {
      if (reduce) s.grow = 1;
      else s.growT = 0;
    }

    function pose(): Pose {
      const q = s.playing && s.t < LOOP_SECONDS ? poseAt(s.t) : REST;
      const m = s.motion;
      return {
        twistLeft: m * q.twistLeft + FLATTEN.twist * s.flat,
        twistRight: m * q.twistRight + FLATTEN.twist * s.flat,
        liftLeft: m * q.liftLeft + PERK_LIFT * s.perkX - FLATTEN.lift * s.flat,
        liftRight: m * q.liftRight + PERK_LIFT * s.perkX - FLATTEN.lift * s.flat - s.dipR,
        tilt: m * q.tilt,
      };
    }

    /** Advances everything by dt seconds; true if the line changed. */
    function step(dt: number): boolean {
      let changed = false;
      if (s.playing) {
        s.t = (s.t + dt) % (LOOP_SECONDS + rest);
        changed = true;
      }
      if (s.perkX) {
        s.perkX = s.perkX < 0.002 ? 0 : s.perkX * Math.exp(-dt / 0.32);
        changed = true;
      }
      if (s.dipR) {
        s.dipR = s.dipR < 0.002 ? 0 : s.dipR * Math.exp(-dt / 0.25);
        changed = true;
      }
      if (s.failT !== null) {
        const ft = (s.failT += dt);
        const down = FAIL.rest;
        const held = down + FAIL.down + FAIL.hold;
        const end = held + FAIL.up;
        s.motion =
          ft < down ? 1 - smoother(ft / down) : ft < end ? 0 : smoother((ft - end) / FAIL.resume);
        s.flat =
          ft < down
            ? 0
            : ft < down + FAIL.down
              ? smoother((ft - down) / FAIL.down)
              : ft < held
                ? 1
                : 1 - smoother((ft - held) / FAIL.up);
        if (ft > end + FAIL.resume) {
          s.failT = null;
          s.motion = 1;
          s.flat = 0;
        }
        changed = true;
      }
      if (s.growT !== null) {
        s.growT += dt;
        const u = clamp01(s.growT / BOOT_SECONDS);
        s.grow = Math.max(s.grow, bootProgress(u));
        if (u >= 1) {
          s.grow = 1;
          s.growT = null;
        }
        changed = true;
      }
      return changed;
    }

    const draw = () => {
      lit.setAttribute("d", linePath(pose(), BROW + (HALF - BROW) * clamp01(s.grow)));
      track.setAttribute("d", s.grow < 1 ? TRACK_PATH : "");
    };

    // One step per tick of two-step's 30 Hz clock; nothing is drawn while the mark is off screen.
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      if (dt >= 1 / 31) {
        last = now;
        if (step(dt) && s.visible) draw();
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const observer = new IntersectionObserver(([entry]) => {
      s.visible = entry?.isIntersecting ?? true;
    });
    observer.observe(svg);

    const onEnter = () => {
      s.perkX = Math.min(0.8, s.perkX + 0.55);
    };
    const targets = perkOn
      ? [...(svg.closest("section") ?? document).querySelectorAll(perkOn)]
      : [];
    for (const target of targets) target.addEventListener("pointerenter", onEnter);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      for (const target of targets) target.removeEventListener("pointerenter", onEnter);
    };
  }, [loop, rest, boot, perkOn]);

  return (
    <svg
      ref={svgRef}
      viewBox={VIEW_BOX[variant]}
      aria-hidden="true"
      focusable="false"
      className={cn("perk-line block overflow-visible", className)}
    >
      <path ref={trackRef} className="trk" d={boot ? TRACK_PATH : ""} />
      <path ref={litRef} className="lit" d={linePath(REST, boot ? BROW : HALF)} />
    </svg>
  );
}
