/**
 * The Ears Perk mark of the Nyuu Labs boot splash, login screen and desktop (nyuu-labs-splash,
 * tools/build_plymouth_minimal.py): one cream line that runs flat, rises into a pair of cat ears and
 * runs flat again, and the 2 s loop that moves them. Units are the boot splash's pixels at 1080p:
 * the middle of the ears' base is (0, 0), y points down, and the full line is ±150 wide.
 */

/** A control point: x, y, and which ear moves it (-1 left, 1 right, 0 neither). */
type Point = readonly [x: number, y: number, side: -1 | 0 | 1];

/** head_segments(): cubic segments from the left brow end to the right one. */
const SEGMENTS: readonly (readonly [Point, Point, Point, Point])[] = [
  [
    [-64, 1, 0],
    [-59, 1, 0],
    [-54.5, -3, 0],
    [-51, -6, 0],
  ],
  [
    [-51, -6, 0],
    [-49, -16, -1],
    [-46, -27, -1],
    [-41.5, -33, -1],
  ],
  [
    [-41.5, -33, -1],
    [-39.5, -35.5, -1],
    [-37.5, -35, -1],
    [-36, -33, -1],
  ],
  [
    [-36, -33, -1],
    [-31, -26, -1],
    [-26, -18, -1],
    [-21, -13, 0],
  ],
  [
    [-21, -13, 0],
    [-8, -17.5, 0],
    [8, -17.5, 0],
    [21, -13, 0],
  ],
  [
    [21, -13, 0],
    [26, -18, 1],
    [31, -26, 1],
    [36, -33, 1],
  ],
  [
    [36, -33, 1],
    [37.5, -35, 1],
    [39.5, -35.5, 1],
    [41.5, -33, 1],
  ],
  [
    [41.5, -33, 1],
    [46, -27, 1],
    [49, -16, 1],
    [51, -6, 0],
  ],
  [
    [51, -6, 0],
    [54.5, -3, 0],
    [59, 1, 0],
    [64, 1, 0],
  ],
];

/** Where the flat runs start (the brow ends) and end, and their height. */
export const BROW = 64;
export const HALF = 150;
const FLAT_Y = 1;

/** The loop's length; perk_pose() and PERK_POSE. */
export const LOOP_SECONDS = 2;
const PIVOT = [36, -9] as const;
const POSE = {
  tilt: 0.022,
  perk: 0.11,
  bump: [0.72, 0.24, 0.12, 0.28] as const,
  sway: 0.035,
  flickLeft: [[0.22, 0.16]] as const,
  flickRight: [
    [1.42, -0.15],
    [1.62, -0.08],
  ] as const,
};
const FLICK = { up: 0.08, back: 0.3, overshoot: 2 };

/** A failed login: both ears laid back and lowered (PERK_FLATTEN). */
export const FLATTEN = { twist: 0.42, lift: 0.3 };
/** How much one Perk-sized lift is, for a key press or a hover. */
export const PERK_LIFT = POSE.perk;

export type Pose = {
  twistLeft: number;
  twistRight: number;
  liftLeft: number;
  liftRight: number;
  tilt: number;
};

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

export function smoother(x: number): number {
  x = clamp01(x);
  return x * x * x * (x * (x * 6 - 15) + 10);
}

function outBack(x: number, overshoot: number): number {
  x = clamp01(x) - 1;
  return x * x * ((overshoot + 1) * x + overshoot) + 1;
}

/** An ear's twitch: out to `amp` (OutQuad), back with a small spring past rest (OutBack). */
function flick(t: number, t0: number, amp: number): number {
  if (t < t0 || t > t0 + FLICK.up + FLICK.back) return 0;
  if (t < t0 + FLICK.up) {
    const u = (t - t0) / FLICK.up;
    return amp * (1 - (1 - u) * (1 - u));
  }
  return amp * (1 - outBack((t - t0 - FLICK.up) / FLICK.back, FLICK.overshoot));
}

/** 0 → 1 → 0 with smootherstep edges. */
function bump(t: number, t0: number, rise: number, hold: number, fall: number): number {
  if (t < t0 || t > t0 + rise + hold + fall) return 0;
  if (t < t0 + rise) return smoother((t - t0) / rise);
  if (t < t0 + rise + hold) return 1;
  return 1 - smoother((t - t0 - rise - hold) / fall);
}

/** perk_pose(t): the left ear flicks, both perk up, the right double-flicks, the head tilts. */
export function poseAt(t: number): Pose {
  const tilt = POSE.tilt * Math.sin(Math.PI * t);
  const lift = POSE.perk * bump(t, ...POSE.bump);
  const sway = POSE.sway * Math.sin(Math.PI * t);
  let twistLeft = 0;
  let twistRight = 0;
  for (const [t0, amp] of POSE.flickLeft) twistLeft += flick(t, t0, amp);
  for (const [t0, amp] of POSE.flickRight) twistRight += flick(t, t0, amp);
  return { twistLeft, twistRight, liftLeft: lift + sway, liftRight: lift - sway, tilt };
}

export const REST: Pose = poseAt(0);

/** An ear's lift stretches it about its base, then it turns about its pivot. */
function earPoint([x, y, side]: Point, pose: Pose): [number, number] {
  if (!side) return [x, y];
  const lift = side < 0 ? pose.liftLeft : pose.liftRight;
  y = PIVOT[1] + (y - PIVOT[1]) * (1 + lift);
  const angle = (side < 0 ? -pose.twistLeft : pose.twistRight) + pose.tilt;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const px = side * PIVOT[0];
  const dx = x - px;
  const dy = y - PIVOT[1];
  return [px + dx * cos - dy * sin, PIVOT[1] + dx * sin + dy * cos];
}

const r = (value: number) => Math.round(value * 100) / 100;
const at = ([x, y]: [number, number]) => `${r(x)} ${r(y)}`;

function curves(pose: Pose, segments = SEGMENTS): string {
  return segments
    .map(
      ([, c1, c2, end]) =>
        `C${at(earPoint(c1, pose))} ${at(earPoint(c2, pose))} ${at(earPoint(end, pose))}`,
    )
    .join("");
}

/**
 * The line as an SVG path: flat from x = -reach, over the head in `pose`, flat to x = reach.
 * `reach` runs from BROW (the head alone) to HALF (the full line).
 */
export function linePath(pose: Pose, reach: number = HALF): string {
  return `M${r(-reach)} ${FLAT_Y}L${-BROW} ${FLAT_Y}${curves(pose)}L${r(reach)} ${FLAT_Y}`;
}

/** The flat runs' track, under the part of the line that hasn't lit yet. */
export const TRACK_PATH = `M${-HALF} ${FLAT_Y}H${-BROW}M${BROW} ${FLAT_Y}H${HALF}`;

/** The head at rest, brow end to brow end. */
export const HEAD_PATH = linePath(REST, BROW);

/** The tiny pair of ears over a chosen name, as on the SDDM users screen: the head without brows. */
export const TINY_EARS_PATH = `M-51 -6${curves(REST, SEGMENTS.slice(1, 8))}`;
