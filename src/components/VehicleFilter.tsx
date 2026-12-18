"use client";

import { useEffect, useRef, useState } from "react";
import { setFlowAdsHidden } from "@/components/InContentAds";

type Cls = { slug: string; label: string; count: number };

/**
 * Filter bar for the vehicle database. The cards stay server-rendered (so
 * search engines see every model); this only hides and shows them, using the
 * data-vclass on each class article and data-name on each model.
 */
export function VehicleFilter({ classes }: { classes: Cls[] }) {
  const [active, setActive] = useState("all");
  const [q, setQ] = useState("");
  const status = useRef<HTMLSpanElement>(null);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const term = q.trim().toLowerCase();
    let visible = 0;
    document.querySelectorAll<HTMLElement>("[data-vclass]").forEach((art) => {
      const classOk = active === "all" || art.dataset.vclass === active;
      let any = false;
      art.querySelectorAll<HTMLElement>("[data-name]").forEach((li) => {
        const ok = !term || (li.dataset.name ?? "").includes(term);
        li.hidden = !ok;
        if (ok) any = true;
      });
      const show = classOk && any;
      art.hidden = !show;
      if (show) visible += art.querySelectorAll("[data-name]:not([hidden])").length;
    });
    // Phone ads sit between the cards; with most cards hidden they would
    // stack up, so they step aside while a filter is on.
    const list = document.querySelector("[data-vclass]")?.parentElement;
    if (list) setFlowAdsHidden(list, active !== "all" || term !== "");
    if (status.current)
      status.current.textContent = visible === 0 ? "No vehicles match." : `Showing ${visible} vehicle${visible === 1 ? "" : "s"}.`;
  }, [active, q]);

  const filtering = active !== "all" || q.trim() !== "";
  const chip = (on: boolean) =>
    `inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
      on
        ? "bg-foreground text-background shadow-sm"
        : "bg-surface text-secondary ring-1 ring-inset ring-line hover:bg-accent-wash hover:text-foreground hover:ring-accent"
    }`;
  const count = (on: boolean) =>
    `rounded-full px-1.5 py-0.5 text-[11px] leading-none tabular-nums ${on ? "bg-background/20" : "bg-line-soft text-muted"}`;

  return (
    <div ref={root} className="mt-6 rounded-2xl border border-line bg-background p-4 shadow-sm sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" aria-hidden>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name, e.g. Banshee"
            aria-label="Search vehicles by name"
            className="w-full rounded-xl bg-surface py-2.5 pl-10 pr-3 text-sm ring-1 ring-inset ring-line transition focus:bg-background focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
        <p className="min-h-5 text-sm text-muted" aria-live="polite">
          {filtering ? (
            <>
              <span ref={status} />{" "}
              <button
                type="button"
                className="font-semibold text-accent-deep hover:underline"
                onClick={() => {
                  setActive("all");
                  setQ("");
                }}
              >
                Clear
              </button>
            </>
          ) : (
            <span className="sr-only" ref={status} />
          )}
        </p>
      </div>
      <div role="group" aria-label="Filter by vehicle class" className="mt-4 flex flex-wrap gap-2">
        <button type="button" aria-pressed={active === "all"} className={chip(active === "all")} onClick={() => setActive("all")}>
          All
          <span className={count(active === "all")}>{classes.reduce((n, c) => n + c.count, 0)}</span>
        </button>
        {classes.map((c) => (
          <button
            key={c.slug}
            type="button"
            aria-pressed={active === c.slug}
            className={chip(active === c.slug)}
            onClick={() => setActive(c.slug)}
          >
            {c.label}
            <span className={count(active === c.slug)}>{c.count}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
