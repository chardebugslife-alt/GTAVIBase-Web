"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { mediaKey } from "@/lib/media";
import { vehicleStats, type VehicleStat } from "@/lib/vehicle-stats";

const MAX = 3;

// Tiny module-level store so every card button and the tray share one selection
// without wrapping the (server-rendered) page in a provider.
let selected: string[] = [];
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
const getSnapshot = () => selected;
const EMPTY: string[] = [];
const getServerSnapshot = () => EMPTY;

function useSelection() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

function toggle(slug: string) {
  if (selected.includes(slug)) selected = selected.filter((s) => s !== slug);
  else if (selected.length < MAX) selected = [...selected, slug];
  else selected = [...selected.slice(1), slug]; // drop the oldest
  emit();
}

function clear() {
  selected = [];
  emit();
}

export function CompareButton({ slug, name }: { slug: string; name: string }) {
  const sel = useSelection();
  const on = sel.includes(slug);
  return (
    <button
      type="button"
      onClick={() => toggle(slug)}
      aria-pressed={on}
      aria-label={`${on ? "Remove" : "Add"} ${name} ${on ? "from" : "to"} comparison`}
      className={`mt-3 w-full border px-3 py-2 text-sm font-semibold transition-colors ${
        on
          ? "border-accent bg-accent text-white"
          : "border-line bg-surface text-secondary hover:border-accent"
      }`}
    >
      {on ? "✓ Added to compare" : "+ Compare"}
    </button>
  );
}

const rows: { label: string; key: keyof VehicleStat; bar?: boolean }[] = [
  { label: "Class", key: "cls" },
  { label: "Maker", key: "maker" },
  { label: "Seats", key: "seats" },
  { label: "Drivetrain", key: "drive" },
  { label: "Looks like", key: "basedOn" },
  { label: "Speed", key: "speed", bar: true },
  { label: "Acceleration", key: "accel", bar: true },
  { label: "Handling", key: "handling", bar: true },
  { label: "Off-road", key: "offroad", bar: true },
  { label: "Strength", key: "strength", bar: true },
];

export function CompareTray() {
  const sel = useSelection();
  const [open, setOpen] = useState(false);
  const list = sel.map((s) => vehicleStats[s]);
  if (list.length === 0) return null;

  return (
    <div
      role="region"
      aria-label="Vehicle comparison"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-background shadow-[0_-8px_24px_rgba(0,0,0,0.08)]"
    >
      <div className="mx-auto max-w-5xl px-5">
        {open && list.length > 0 && (
          <div className="max-h-[65vh] overflow-auto py-4">
            <table className="w-full min-w-[480px] table-fixed border-collapse text-sm">
              <caption className="sr-only">
                Side-by-side comparison of {list.map((v) => v.name).join(", ")}
              </caption>
              <thead>
                <tr>
                  <th className="w-24 sm:w-32" />
                  {list.map((v) => (
                    <th key={v.model} scope="col" className="px-2 pb-3 text-left align-bottom">
                      <div className="relative aspect-video w-full overflow-hidden bg-black">
                        <Image
                          src={mediaKey(v.image)}
                          alt=""
                          fill
                          sizes="(max-width: 640px) 33vw, 300px"
                          className="object-contain"
                        />
                      </div>
                      <span className="mt-2 block font-semibold leading-tight text-foreground">
                        {v.name}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => {
                  const vals = list.map((v) => v[r.key] as string | number | null);
                  if (vals.every((x) => x == null)) return null;
                  const best = r.bar
                    ? Math.max(...vals.map((x) => (typeof x === "number" ? x : -1)))
                    : null;
                  return (
                    <tr key={r.key} className="border-t border-line">
                      <th scope="row" className="py-2 pr-2 text-left text-xs font-normal text-muted">
                        {r.label}
                      </th>
                      {vals.map((x, i) => (
                        <td key={list[i].model} className="px-2 py-2 align-middle">
                          {x == null ? (
                            <span className="text-faint">—</span>
                          ) : r.bar && typeof x === "number" ? (
                            <div className="flex items-center gap-2">
                              <span className="h-1.5 flex-1 bg-line">
                                <span
                                  className={`block h-full ${x === best && list.length > 1 ? "bg-accent" : "bg-faint"}`}
                                  style={{ width: `${Math.min(x, 10) * 10}%` }}
                                />
                              </span>
                              <span
                                className={`w-7 text-right tabular-nums ${x === best && list.length > 1 ? "font-semibold text-foreground" : "text-secondary"}`}
                              >
                                {x.toFixed(1)}
                              </span>
                            </div>
                          ) : (
                            <span className="text-secondary">{String(x)}</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="mt-3 text-xs text-muted">
              Ratings are GTABase&rsquo;s own 0–10 scale, not Rockstar figures. The
              highlighted bar marks the highest value in each row.
            </p>
          </div>
        )}
        <div className="flex flex-wrap items-center gap-3 py-3">
          <p className="text-sm font-semibold text-foreground">
            Compare ({list.length}/{MAX})
          </p>
          <ul className="flex min-w-0 flex-1 flex-wrap gap-2">
            {list.map((v, i) => (
              <li key={v.model}>
                <button
                  type="button"
                  onClick={() => toggle(sel[i])}
                  aria-label={`Remove ${v.name} from comparison`}
                  className="inline-flex items-center gap-1.5 border border-line bg-surface px-2 py-1 text-xs text-secondary hover:border-accent"
                >
                  {v.name} <span aria-hidden>×</span>
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            disabled={list.length < 2}
            className="border border-accent bg-accent px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            {list.length < 2 ? "Pick one more" : open ? "Hide comparison" : "Compare now"}
          </button>
          <button
            type="button"
            onClick={() => {
              clear();
              setOpen(false);
            }}
            className="px-2 py-2 text-sm text-muted hover:text-foreground"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
