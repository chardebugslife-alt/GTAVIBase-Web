/**
 * Original, code-generated cover art. Replaces third-party game artwork so
 * every picture on the site is ours: a deterministic neon-skyline scene seeded
 * from a string, so the same page always gets the same picture and different
 * pages get visibly different ones. Fills its (relatively positioned) parent.
 */

const PALETTES = [
  // [sky top, sky bottom, sun top, sun bottom, building, window]
  ["#1b0b3a", "#ff3d8b", "#ffd166", "#ff4d6d", "#12062b", "#ffd166"],
  ["#06203a", "#18c5c0", "#fff3b0", "#ff9e5e", "#04162b", "#fff3b0"],
  ["#2a0a2e", "#ff7a3d", "#ffe29a", "#ff3d8b", "#1a0720", "#ffe29a"],
  ["#0c1445", "#7b5cff", "#ffb3e6", "#ff4d9d", "#080d2e", "#bfb2ff"],
  ["#1a0b2e", "#00bfa5", "#fff1a8", "#ff6b9d", "#0f0620", "#9ff3e6"],
] as const;

function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Small seeded PRNG (mulberry32) so the scene is stable across renders. */
function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function GeneratedArt({
  seed,
  alt = "",
  className = "",
}: {
  seed: string;
  alt?: string;
  className?: string;
}) {
  const h = hash(seed);
  const rand = rng(h);
  const [skyTop, skyBottom, sunTop, sunBottom, building, windowColor] =
    PALETTES[h % PALETTES.length];
  const id = `ga${h.toString(36)}`;

  const W = 1600;
  const H = 900;
  const horizon = 600;
  const sunX = 300 + rand() * 1000;
  const sunR = 150 + rand() * 90;

  // Skyline: adjacent towers of random width/height, with sparse lit windows.
  const towers: { x: number; w: number; top: number; wins: [number, number][] }[] = [];
  let x = -20;
  while (x < W) {
    const w = 70 + rand() * 120;
    const top = horizon - (90 + rand() * 280);
    const wins: [number, number][] = [];
    for (let wy = top + 24; wy < horizon - 16; wy += 30) {
      for (let wx = x + 14; wx < x + w - 18; wx += 24) {
        if (rand() < 0.22) wins.push([wx, wy]);
      }
    }
    towers.push({ x, w, top, wins });
    x += w + (rand() < 0.3 ? 14 : 0);
  }

  const gridLines: number[] = [];
  for (let i = -12; i <= 12; i++) gridLines.push(i);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      className={`absolute inset-0 h-full w-full ${className}`}
    >
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={skyTop} />
          <stop offset="1" stopColor={skyBottom} />
        </linearGradient>
        <linearGradient id={`${id}u`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sunTop} />
          <stop offset="1" stopColor={sunBottom} />
        </linearGradient>
        <clipPath id={`${id}c`}>
          <circle cx={sunX} cy={horizon - sunR * 0.55} r={sunR} />
        </clipPath>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}s)`} />
      <g clipPath={`url(#${id}c)`}>
        <rect
          x={sunX - sunR}
          y={horizon - sunR * 1.55}
          width={sunR * 2}
          height={sunR * 2}
          fill={`url(#${id}u)`}
        />
        {[0.55, 0.68, 0.8, 0.9].map((f) => (
          <rect
            key={f}
            x={sunX - sunR}
            y={horizon - sunR * 1.55 + sunR * 2 * f}
            width={sunR * 2}
            height={6 + f * 14}
            fill={skyBottom}
          />
        ))}
      </g>
      {towers.map((t) => (
        <g key={t.x}>
          <rect x={t.x} y={t.top} width={t.w} height={horizon - t.top} fill={building} />
          {t.wins.map(([wx, wy]) => (
            <rect key={`${wx}-${wy}`} x={wx} y={wy} width={10} height={14} fill={windowColor} opacity={0.75} />
          ))}
        </g>
      ))}
      <rect y={horizon} width={W} height={H - horizon} fill={building} />
      <g stroke={skyBottom} strokeOpacity={0.55} strokeWidth={2}>
        {[24, 60, 110, 180, 270].map((d) => (
          <line key={d} x1={0} x2={W} y1={horizon + d} y2={horizon + d} />
        ))}
        {gridLines.map((i) => (
          <line key={i} x1={W / 2 + i * 30} y1={horizon} x2={W / 2 + i * 220} y2={H} />
        ))}
      </g>
    </svg>
  );
}
