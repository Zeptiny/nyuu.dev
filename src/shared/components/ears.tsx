import { HEAD_PATH, TINY_EARS_PATH } from "@/shared/lib/perk";

/**
 * The tiny pair of ears over a chosen name (.perk-pick in styles.css): hidden until its name is the
 * current one, or under the pointer with .perk-hover.
 */
export function TinyEars() {
  return (
    <svg
      viewBox="-53 -38 106 35"
      aria-hidden="true"
      focusable="false"
      className="perk-tiny overflow-visible"
    >
      <path d={TINY_EARS_PATH} />
    </svg>
  );
}

/**
 * The ears that rise out of a .perk-edge card's top edge under the pointer. The paper behind the
 * head hides the edge between its brows, so the edge runs into the head as the splash's line does;
 * it reaches a pixel or two above and below the edge, so a rounded edge can't show through.
 */
export function EdgeEars() {
  return (
    <svg
      viewBox="-66 -40 132 42.9"
      aria-hidden="true"
      focusable="false"
      className="perk-edge-ears overflow-visible"
    >
      <rect x={-64} y={-5} width={128} height={12} />
      <path d={HEAD_PATH} />
    </svg>
  );
}
