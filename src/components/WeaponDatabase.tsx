"use client";

import { useMemo, useState } from "react";
import { weapons } from "@/lib/weapon-stats";
import { AdBanner } from "@/components/AdUnit";
import { adUnitsEnabled } from "@/lib/ads";

/**
 * Phones: a banner after this many cards, with each gap twice the last. One
 * every few cards came to 49 in a list of 200, all requested at once. These,
 * plus the ones outside the list (more on shorter screens), keep the page to
 * 10 to 15, and the early ones sit where most readers get to.
 */
const ADS_AFTER = [4, 12, 28, 60];

const classes = Array.from(new Set(weapons.map((w) => w.cls)));
const SORTS = [
  { key: "name", label: "Name" },
  { key: "rating", label: "Rating" },
  { key: "price", label: "Price" },
] as const;
type SortKey = (typeof SORTS)[number]["key"];

export function WeaponDatabase() {
  const [q, setQ] = useState("");
  const [cls, setCls] = useState("all");
  const [sort, setSort] = useState<SortKey>("name");
  const [uniqueOnly, setUniqueOnly] = useState(false);

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return weapons
      .filter(
        (w) =>
          (cls === "all" || w.cls === cls) &&
          (!uniqueOnly || w.unique) &&
          (!term ||
            `${w.name} ${w.maker ?? ""} ${w.basedOn ?? ""}`.toLowerCase().includes(term)),
      )
      .sort((a, b) => {
        if (sort === "name") return a.name.localeCompare(b.name);
        const av = a[sort];
        const bv = b[sort];
        if (av == null && bv == null) return a.name.localeCompare(b.name);
        if (av == null) return 1;
        if (bv == null) return -1;
        return bv - av;
      });
  }, [q, cls, sort, uniqueOnly]);

  const chip = (on: boolean) =>
    `rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
      on
        ? "bg-foreground text-background"
        : "bg-surface text-secondary ring-1 ring-inset ring-line hover:text-foreground hover:ring-pink"
    }`;

  return (
    // The list re-renders as it is sorted and filtered, so InContentAds keeps
    // out of it: ads it inserted would be left behind in a clump. The list
    // places its own phone ads instead (ADS_AFTER).
    <div data-no-ads>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by name, maker or real-world gun"
          aria-label="Search weapons"
          className="w-full border border-line bg-background px-4 py-2 text-sm sm:max-w-sm"
        />
        <label className="flex items-center gap-2 text-sm text-secondary">
          Sort by
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="border border-line bg-background px-2 py-1.5"
          >
            {SORTS.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm text-secondary">
          <input type="checkbox" checked={uniqueOnly} onChange={(e) => setUniqueOnly(e.target.checked)} />
          Unique variants only
        </label>
      </div>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by class">
        <button type="button" className={chip(cls === "all")} onClick={() => setCls("all")}>
          All ({weapons.length})
        </button>
        {classes.map((c) => (
          <button key={c} type="button" className={chip(cls === c)} onClick={() => setCls(c)}>
            {c} ({weapons.filter((w) => w.cls === c).length})
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted" aria-live="polite">
        {list.length === 0 ? "No weapons match." : `Showing ${list.length} weapon${list.length === 1 ? "" : "s"}.`}
      </p>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.flatMap((w, i) => [
          // Ads are siblings of the cards, keyed by position rather than by
          // weapon: sorting and filtering move the cards past them, so each ad
          // keeps its place and is requested once.
          adUnitsEnabled && ADS_AFTER.includes(i) && (
            <li key={`ad-${i}`} className="sm:col-span-2 md:hidden">
              <AdBanner lazy className="my-5" />
            </li>
          ),
          <li key={w.slug} className="border border-line bg-surface">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={w.image}
              alt={`${w.name}, ${w.cls.toLowerCase()} in GTA 6`}
              width={320}
              height={180}
              loading="lazy"
              className="aspect-video w-full bg-background object-contain"
            />
            <div className="p-4">
              <h3 className="font-semibold text-foreground">
                {w.name}
                {w.unique && (
                  <span className="ml-2 text-xs font-normal text-yellow-500" title="Unique variant">
                    ★ Unique
                  </span>
                )}
              </h3>
              <p className="text-xs uppercase tracking-wider text-teal">{w.cls}</p>
              <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-sm text-muted">
                {w.maker && (<><dt>Maker</dt><dd className="text-right text-foreground">{w.maker}</dd></>)}
                {w.basedOn && (<><dt>Based on</dt><dd className="text-right text-foreground">{w.basedOn}</dd></>)}
                {w.price != null && (<><dt>Price</dt><dd className="text-right text-foreground">${w.price.toLocaleString("en-US")}</dd></>)}
                {w.rating != null && (<><dt>Rating</dt><dd className="text-right text-foreground">{w.rating}/10</dd></>)}
              </dl>
            </div>
          </li>,
        ])}
      </ul>
    </div>
  );
}
