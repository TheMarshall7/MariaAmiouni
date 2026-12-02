import React from "react";

type SpecksProps = {
  /** "light" for dark backgrounds, "green" for pale ones. */
  tone?: "green" | "light";
  count?: number;
  /** How far in from the edges the specks may sit, as a percentage. */
  spread?: number;
  /** Extra specks gathered in the top left corner. */
  topLeft?: number;
};

/** Fixed pseudo-random layout, so the specks sit in the same places on every visit. */
function layout(count: number, spread: number, topLeft: number) {
  return Array.from({ length: count + topLeft }, (_, i) => {
    const along = (i * 61.8) % 100;
    const edge = (i * 7.3) % spread;
    // Cycle through the four margins, where the specks can be seen.
    const [left, top] =
      i >= count
        ? [(i * 13.7) % 24, 6 + ((i * 8.9) % 24)]
        : [
            [edge, along],
            [along, edge],
            [100 - edge, along],
            [along, 100 - edge],
          ][i % 4];
    return {
      left,
      top,
      size: 2 + (i % 4),
      duration: 11 + (i % 7) * 2,
      delay: -((i * 2.7) % 20),
      opacity: 0.18 + (i % 5) * 0.06,
    };
  });
}

export const FloatingSpecks: React.FC<SpecksProps> = ({ tone = "green", count = 42, spread = 12, topLeft = 0 }) => (
  <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
    {layout(count, spread, topLeft).map((s, i) => (
      <span
        key={i}
        className={`speck ${tone === "light" ? "speck-light" : ""}`}
        style={
          {
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
            "--speck-opacity": s.opacity,
          } as React.CSSProperties
        }
      />
    ))}
  </div>
);
