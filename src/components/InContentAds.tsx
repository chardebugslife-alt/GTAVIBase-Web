"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { AdBanner } from "@/components/AdUnit";
import { adFreeRoutes, adUnitsEnabled } from "@/lib/ads";

/**
 * Evenly spaced banner ads between content on phones.
 *
 * Hand-placed in-content ads (AdBreak, AdInArticle) sit wherever each page's
 * markup put them, which on a narrow screen means very uneven gaps: two ads a
 * screen apart, then nothing for five screens. On phones those are hidden
 * (`hidden md:block`) and this component places the in-content ads instead:
 * once the page has laid out, it measures the content, finds every natural
 * break (between paragraphs, cards or sections, never inside one) and picks
 * the set of breaks that spaces banners as evenly as possible, about
 * SCREENS_BETWEEN_ADS screens of reading apart. The top banner under the
 * header and the banner above the footer stay as they are; the spacing runs
 * from the first to the second.
 *
 * The banners are marked `lazy`, but they are requested as soon as they are
 * placed while `lazyAdsEnabled` (src/lib/ads.ts) is off. Tablets and desktops
 * keep the hand-placed ads.
 */

/** Phones: below Tailwind's `md` breakpoint (768px). */
const PHONE_QUERY = "(max-width: 767.98px)";
/** Reading between two ads, in screen heights. */
const SCREENS_BETWEEN_ADS = 1.5;
/** No two ads closer than this share of the gap. */
const MIN_GAP = 0.6;
/** Cost of each level a break is nested, against the squared share the gap
 *  is off by: prefers a break between whole sections over one inside a
 *  section when the two are within about a tenth of the gap. */
const DEPTH_COST = 0.004;
/** Breaks after blocks shorter than this are skipped (labels, eyebrows). */
const MIN_BLOCK_BEFORE = 36;

/** Elements whose children may be separated by an ad. Lists get an `li`. */
const FLOW_PARENTS = new Set(["MAIN", "DIV", "SECTION", "ARTICLE", "UL", "OL"]);
const HEADING = /^H[1-6]$/;
const AD_SELECTOR =
  'aside[aria-label="Advertisement"], ins.adsbygoogle, .google-auto-placed, [data-flow-ad]';

type Break = { y: number; parent: Element; before: Element; depth: number };

let nextId = 0;

/**
 * Show or hide the phone ads inside `root`. For filterable lists: while a
 * filter hides most of the items, the ads between them would end up stacked
 * on top of each other.
 */
export function setFlowAdsHidden(root: ParentNode, hidden: boolean) {
  root.querySelectorAll<HTMLElement>("[data-flow-ad]").forEach((el) => {
    el.hidden = hidden;
  });
}

/** Laid-out, in-flow, visible children (no absolutely placed rails or trays). */
function flowChildren(el: Element) {
  return [...el.children].filter((k) => {
    const r = k.getBoundingClientRect();
    if (r.height <= 0 || r.width <= 0) return false;
    const pos = getComputedStyle(k).position;
    return pos !== "absolute" && pos !== "fixed";
  });
}

/** A heading, or a block that ends with one (a section's title row): what
 *  follows belongs to it, so no ad goes in between. */
function endsWithHeading(el: Element, box: DOMRect) {
  if (HEADING.test(el.tagName) || el.tagName === "HEADER") return true;
  return [...el.querySelectorAll("h1, h2, h3, h4, h5, h6")].some(
    (h) => box.bottom - h.getBoundingClientRect().bottom < 40,
  );
}

function isAdBlock(el: Element) {
  if (el.matches(AD_SELECTOR)) return true;
  const only = el.children.length === 1 ? el.firstElementChild : null;
  return !!only && only.matches(AD_SELECTOR);
}

/** Every spot between two stacked, full-width blocks, at any depth. */
function collectBreaks(el: Element, depth: number, scrollY: number, out: Break[]) {
  if (depth > 8) return;
  const style = getComputedStyle(el);
  const inner =
    el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
  const kids = flowChildren(el);
  for (let i = 1; i < kids.length; i++) {
    const a = kids[i - 1];
    const b = kids[i];
    const ra = a.getBoundingClientRect();
    const rb = b.getBoundingClientRect();
    const fullWidth = ra.width >= inner * 0.9 && rb.width >= inner * 0.9;
    const stacked = rb.top >= ra.bottom - 1;
    if (!fullWidth || !stacked) continue;
    if (ra.height < MIN_BLOCK_BEFORE || endsWithHeading(a, ra)) continue;
    if (isAdBlock(a) || isAdBlock(b)) continue;
    out.push({ y: rb.top + scrollY, parent: el, before: b, depth });
  }
  for (const k of kids) {
    if (!FLOW_PARENTS.has(k.tagName)) continue;
    // Interactive widgets that re-render their own lists opt out.
    if ((k as HTMLElement).dataset.noAds !== undefined) continue;
    const ks = getComputedStyle(k);
    // Scrollers and clipped cards keep their contents together.
    if (ks.overflowX !== "visible" || ks.overflowY !== "visible") continue;
    collectBreaks(k, depth + 1, scrollY, out);
  }
}

/**
 * The most even spacing between `from` and `to` using only the given breaks:
 * a shortest path over the breaks where each gap costs its squared distance
 * from the ideal gap. Long stretches with no break in them stay long, and the
 * ads either side shift to share the difference.
 */
function evenBreaks(breaks: Break[], from: number, to: number, gap: number) {
  const min = gap * MIN_GAP;
  const pts = breaks.filter((b) => b.y - from >= min && to - b.y >= min);
  const ys = [from, ...pts.map((b) => b.y), to];
  const n = ys.length;
  const cost = new Array<number>(n).fill(Infinity);
  const prev = new Array<number>(n).fill(-1);
  cost[0] = 0;
  const gapCost = (d: number) => ((d - gap) / gap) ** 2;
  for (let j = 1; j < n; j++) {
    const own = j < n - 1 ? pts[j - 1].depth * DEPTH_COST : 0;
    for (let i = j - 1; i >= 0; i--) {
      const d = ys[j] - ys[i];
      if (d < min && i > 0) continue;
      // Gaps over four times the ideal are only worth weighing when nothing
      // nearer exists (a huge block with no break inside).
      if (d > gap * 4 && prev[j] !== -1) break;
      const c = cost[i] + gapCost(d) + own;
      if (c < cost[j]) {
        cost[j] = c;
        prev[j] = i;
      }
    }
  }
  const picked: Break[] = [];
  for (let k = prev[n - 1]; k > 0; k = prev[k]) picked.push(pts[k - 1]);
  return picked.reverse();
}

/** Measure the page and insert empty hosts where the ads go. */
function placeHosts(): HTMLElement[] {
  const main = document.getElementById("main");
  if (!main) return [];
  const sy = window.scrollY;
  const box = main.getBoundingClientRect();
  const start = box.top + sy;
  const end = box.bottom + sy;
  const gap = Math.round(window.innerHeight * SCREENS_BETWEEN_ADS);

  const found: Break[] = [];
  collectBreaks(main, 0, sy, found);
  // One break per spot: where several nest at the same height, keep the
  // shallowest.
  found.sort((p, q) => p.y - q.y || p.depth - q.depth);
  const breaks = found.filter((b, i) => i === 0 || b.y - found[i - 1].y > 12);

  // Ads already in the content (ones a widget renders itself, or ones Auto
  // ads put in) stay where they are; the spacing is worked out between them.
  const fixed = [...main.querySelectorAll(AD_SELECTOR)]
    .map((el) => el.getBoundingClientRect())
    .filter((r) => r.height > 0)
    .map((r) => ({ top: r.top + sy, bottom: r.bottom + sy }))
    .sort((p, q) => p.top - q.top);
  const chosen: Break[] = [];
  let from = start;
  for (const f of [...fixed, { top: end, bottom: end }]) {
    if (f.top > from) chosen.push(...evenBreaks(breaks, from, f.top, gap));
    from = Math.max(from, f.bottom);
  }

  return chosen.map((b) => {
    const list = b.parent.tagName === "UL" || b.parent.tagName === "OL";
    const host = document.createElement(list ? "li" : "div");
    // `display: block` keeps an inserted <li> out of an <ol>'s numbering.
    host.style.display = "block";
    host.style.listStyle = "none";
    host.dataset.flowAd = String(++nextId);
    b.parent.insertBefore(host, b.before);
    return host;
  });
}

export function InContentAds() {
  const pathname = usePathname();
  const [hosts, setHosts] = useState<HTMLElement[]>([]);

  useEffect(() => {
    const adFree = adFreeRoutes.some(
      (r) => pathname === r || pathname.startsWith(`${r}/`),
    );
    if (!adUnitsEnabled || adFree) return;
    const phone = window.matchMedia(PHONE_QUERY);
    if (!phone.matches) return;

    let placed: HTMLElement[] = [];
    let timer = 0;
    const clear = () => {
      placed.forEach((h) => h.remove());
      placed = [];
      setHosts([]);
    };
    // Measure once the page has laid out (images, fonts) so the breaks are
    // where the reader will actually see them.
    const run = () => {
      timer = window.setTimeout(() => {
        if (!phone.matches) return;
        placed = placeHosts();
        setHosts(placed);
      }, 400);
    };
    // Rotated or resized past phone width: the hand-placed ads take over.
    const onChange = (e: MediaQueryListEvent) => {
      if (!e.matches) clear();
    };

    if (document.readyState === "complete") run();
    else window.addEventListener("load", run, { once: true });
    phone.addEventListener("change", onChange);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", run);
      phone.removeEventListener("change", onChange);
      placed.forEach((h) => h.remove());
    };
  }, [pathname]);

  return hosts.map((host) =>
    createPortal(<AdBanner lazy className="my-8" />, host, host.dataset.flowAd),
  );
}
