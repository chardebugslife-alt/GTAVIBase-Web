"use client";

import { useMemo, useState } from "react";
import { vehicleStats } from "@/lib/vehicle-stats";
import { GeneratedArt } from "@/components/GeneratedArt";

const STATS = [
  { key: "speed", label: "Top speed" },
  { key: "accel", label: "Acceleration" },
  { key: "handling", label: "Handling" },
  { key: "offroad", label: "Off-road" },
  { key: "strength", label: "Toughness" },
] as const;
type StatKey = (typeof STATS)[number]["key"];

const PRESETS: { name: string; w: Record<StatKey, number> }[] = [
  { name: "Getaway driver", w: { speed: 4, accel: 5, handling: 4, offroad: 1, strength: 2 } },
  { name: "Heist crew hauler", w: { speed: 1, accel: 2, handling: 2, offroad: 2, strength: 5 } },
  { name: "Back-road explorer", w: { speed: 1, accel: 2, handling: 3, offroad: 5, strength: 3 } },
  { name: "Street racer", w: { speed: 5, accel: 4, handling: 5, offroad: 0, strength: 0 } },
];

const all = Object.entries(vehicleStats).map(([slug, v]) => ({ slug, ...v }));
const classes = Array.from(new Set(all.map((v) => v.cls).filter(Boolean))) as string[];

export function VehiclePicker() {
  const [w, setW] = useState<Record<StatKey, number>>(PRESETS[0].w);
  const [cls, setCls] = useState("");

  const ranked = useMemo(() => {
    const total = Object.values(w).reduce((a, b) => a + b, 0) || 1;
    return all
      .filter((v) => (!cls || v.cls === cls))
      .map((v) => {
        let known = 0;
        let sum = 0;
        for (const s of STATS) {
          const val = v[s.key];
          if (val != null && w[s.key] > 0) {
            sum += val * w[s.key];
            known += w[s.key];
          }
        }
        // Only score on stats the vehicle actually has; need most of the weight covered.
        const score = known / total >= 0.6 ? sum / known : null;
        return { v, score };
      })
      .filter((r) => r.score !== null)
      .sort((a, b) => (b.score as number) - (a.score as number))
      .slice(0, 8);
  }, [w, cls]);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.name}
            type="button"
            onClick={() => setW(p.w)}
            className="rounded-full border border-line px-4 py-1.5 text-sm hover:border-pink"
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {STATS.map((s) => (
          <label key={s.key} className="grid gap-1 text-sm">
            <span className="flex justify-between">
              <span>{s.label}</span>
              <span className="text-muted">weight {w[s.key]}</span>
            </span>
            <input
              type="range"
              min={0}
              max={5}
              value={w[s.key]}
              onChange={(e) => setW({ ...w, [s.key]: Number(e.target.value) })}
              className="accent-[#e6007e]"
            />
          </label>
        ))}
        <label className="grid gap-1 text-sm">
          <span>Vehicle class</span>
          <select
            value={cls}
            onChange={(e) => setCls(e.target.value)}
            className="border border-line bg-background px-3 py-2"
          >
            <option value="">Any class</option>
            {classes.sort().map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
      </div>

      <ol className="mt-8 grid gap-3" aria-live="polite">
        {ranked.length === 0 && (
          <li className="text-muted">No vehicle has enough rated stats for this mix. Lower a weight or change the class.</li>
        )}
        {ranked.map(({ v, score }, i) => (
          <li key={v.slug} className="grid grid-cols-[96px_minmax(0,1fr)_auto] items-center gap-4 border border-line p-3">
            <span className="relative block aspect-video overflow-hidden bg-black">
              <GeneratedArt seed={v.name} />
            </span>
            <span>
              <span className="block font-semibold">
                {i + 1}. {v.name}
              </span>
              <span className="text-xs text-muted">
                {[v.cls, v.seats ? `${v.seats} seats` : null, v.drive].filter(Boolean).join(" · ")}
              </span>
            </span>
            <span className="text-right text-2xl font-semibold tabular-nums">{(score as number).toFixed(1)}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
