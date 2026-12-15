/**
 * Decorative cover background used where we have no picture of our own: a
 * sunset gradient with a sun on the horizon, seeded from a string so the same
 * card always gets the same colours.
 *
 * Pure CSS on purpose. The previous version drew a procedural skyline in SVG
 * (hundreds of rects per card, 12-35 KB each), and React serialised every
 * shape a second time into the page payload. That made the homepage about
 * 1 MB and /vehicles about 2.8 MB of HTML, and pages took 20-80 seconds to
 * render on a cold Worker. This renders as one element of a few hundred bytes.
 *
 * It is decoration, not a picture of the thing named on the card, so it is
 * hidden from assistive tech and carries no alt text: describing an abstract
 * gradient as "Pegassi Tempesta supercar" would mislead readers and search
 * engines. `alt` is accepted only so existing call sites keep compiling.
 */

const PALETTES = [
  // [sky top, sky bottom, sun, ground]
  ["#1b0b3a", "#ff3d8b", "#ffd166", "#12062b"],
  ["#06203a", "#18c5c0", "#fff3b0", "#04162b"],
  ["#2a0a2e", "#ff7a3d", "#ffe29a", "#1a0720"],
  ["#0c1445", "#7b5cff", "#ffb3e6", "#080d2e"],
  ["#1a0b2e", "#00bfa5", "#fff1a8", "#0f0620"],
] as const;

function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function GeneratedArt({
  seed,
  className = "",
}: {
  seed: string;
  /** Ignored: the art is decorative. Kept for call-site compatibility. */
  alt?: string;
  className?: string;
}) {
  const h = hash(seed);
  const [skyTop, skyBottom, sun, ground] = PALETTES[h % PALETTES.length];
  // Sun position along the horizon, 20-80% across.
  const sunX = 20 + (h >>> 8) % 61;

  return (
    <span
      aria-hidden
      className={`absolute inset-0 block ${className}`}
      style={{
        background: [
          `linear-gradient(to bottom, transparent 68%, ${ground} 68%)`,
          `radial-gradient(circle at ${sunX}% 68%, ${sun} 0 18%, transparent 18.5%)`,
          `linear-gradient(${skyTop}, ${skyBottom})`,
        ].join(","),
      }}
    />
  );
}
