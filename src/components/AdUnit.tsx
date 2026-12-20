"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { adFreeRoutes, adsConfig, adUnitsEnabled, lazyAdsEnabled } from "@/lib/ads";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

type AdFormat = "auto" | "horizontal" | "vertical" | "fluid";

type AdUnitProps = {
  /** The AdSense ad-unit slot id. If empty, nothing renders. */
  slot: string;
  format?: AdFormat;
  /** In-article/in-feed layout key (only used with format="fluid"). */
  layout?: string;
  /** Let AdSense pick the size to fill the parent width. */
  responsive?: boolean;
  className?: string;
  /** Min height reserves space to avoid layout shift before the ad fills. */
  style?: React.CSSProperties;
  /** Request the ad only when the slot is about a screen from view. Has no
   *  effect while `lazyAdsEnabled` is off. */
  lazy?: boolean;
};

/**
 * A single Google AdSense unit. Renders a labelled, theme-matched frame around
 * the AdSense <ins> tag. Returns null when ads are disabled or no slot is
 * configured, so pages stay clean until AdSense credentials are set.
 */
export function AdUnit({
  slot,
  format = "auto",
  layout,
  responsive = true,
  className = "",
  style,
  lazy = false,
}: AdUnitProps) {
  const pushed = useRef(false);
  const insRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    const ins = insRef.current;
    if (!adUnitsEnabled || !slot || !ins || pushed.current) return;
    // `adsbygoogle.push({})` does not fill the unit that called it: it fills
    // the first `ins.adsbygoogle` in the page that has no ad yet. Units hidden
    // at this screen width (the side rails below 1400px) come first in the
    // page, so they would take the visible units' requests, fail with
    // "No slot size for availableWidth=0", and leave the last visible units
    // empty. So the tag only gets its `adsbygoogle` class (set here rather than
    // in JSX) once it is actually on screen.
    const fill = () => {
      if (pushed.current || ins.offsetWidth === 0) return false;
      ins.classList.add("adsbygoogle");
      pushed.current = true;
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch {
        // AdSense throws if the script hasn't loaded yet or an ad blocker is
        // present; failing silently keeps the page fully functional.
      }
      return true;
    };
    if (!lazy || !lazyAdsEnabled) {
      if (fill()) return;
      // No width yet: hidden at this screen size, or not laid out. Ask for the
      // ad the moment the slot appears (window widened, phone rotated) instead
      // of leaving it empty for the rest of the visit.
      const ro = new ResizeObserver(() => {
        if (fill()) ro.disconnect();
      });
      ro.observe(ins);
      return () => ro.disconnect();
    }
    // Long pages can carry dozens of slots on a phone. Requesting each one
    // only as it nears the screen (one screen ahead) keeps the page fast and
    // means every ad that loads has a reader about to see it.
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && fill()) io.disconnect();
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(ins);
    return () => io.disconnect();
  }, [slot, lazy]);

  if (!adUnitsEnabled || !slot) return null;

  return (
    <aside
      aria-label="Advertisement"
      className={`overflow-hidden border border-line bg-surface ${className}`}
    >
      <p className="px-3 py-1.5 text-[10px] uppercase tracking-wider text-faint">
        Advertisement
      </p>
      <ins
        ref={insRef}
        className="block"
        style={{ display: "block", ...style }}
        data-ad-client={adsConfig.client}
        data-ad-slot={slot}
        data-ad-format={format}
        data-ad-layout={layout}
        data-full-width-responsive={responsive ? "true" : "false"}
      />
    </aside>
  );
}

/**
 * Banner sizing. `format="horizontal"` makes AdSense pick a banner-shaped
 * creative that fits the container: 320x50/100 on phones, 468 to 728x90 on
 * tablets, up to 970x90/250 on desktop. `full-width-responsive` is OFF on
 * purpose: on phones it forces the slot to the full screen width and a square
 * height (390px tall), which is not a banner. The reserved height covers the
 * tallest common phone banner (100px) without cropping anything: never clip the
 * ad itself (maxHeight/overflow tricks breach AdSense policy), so no max height.
 */
const BANNER_STYLE: React.CSSProperties = { minHeight: 100 };

/** Wide, responsive banner — good above the footer or between sections. */
export function AdBanner({
  className = "",
  lazy = false,
}: {
  className?: string;
  lazy?: boolean;
}) {
  return (
    <AdUnit
      slot={adsConfig.slots.horizontal}
      format="horizontal"
      responsive={false}
      className={className}
      style={BANNER_STYLE}
      lazy={lazy}
    />
  );
}

/** Tall, sticky-friendly unit for the side rail on wide screens. */
export function AdSidebar({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <AdUnit
      // No dedicated vertical unit yet: reuse the responsive banner unit, which
      // sizes itself to the 160px rail. Set NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR to a
      // real vertical unit for better fill.
      slot={adsConfig.slots.sidebar || adsConfig.slots.horizontal}
      format={adsConfig.slots.sidebar ? "vertical" : "auto"}
      responsive={false}
      className={className}
      style={{ minHeight: 250, ...style }}
    />
  );
}

/**
 * Hand-placed in-content ads show from tablet width up. On phones they are
 * hidden and InContentAds places banners at even gaps instead, so the spacing
 * does not depend on where each page's markup happened to put them. A hidden
 * unit is never requested (AdUnit skips units with no width).
 */
const FROM_TABLET = "hidden md:block";

/**
 * Responsive display unit inside an article body. The "GTAVIBase in-article"
 * unit is a display ad (not AdSense's fluid In-article type), so it uses
 * format="auto"; without its own slot it falls back to the banner unit.
 * Tablet and desktop only (see FROM_TABLET).
 */
export function AdInArticle({ className = "" }: { className?: string }) {
  className = `${FROM_TABLET} ${className}`;
  if (!adsConfig.slots.inArticle) {
    return <AdUnit slot={adsConfig.slots.horizontal} format="horizontal" responsive={false} className={className} style={BANNER_STYLE} />;
  }
  return <AdUnit slot={adsConfig.slots.inArticle} format="auto" className={className} />;
}

/**
 * Banner placed between content sections on long pages. Margin lives on the ad
 * itself, so when ads are off the gap disappears with it. Tablet and desktop
 * only (see FROM_TABLET).
 */
export function AdBreak({ className = "" }: { className?: string }) {
  return <AdBanner className={`${FROM_TABLET} my-8 sm:my-12 ${className}`} />;
}

/** Routes that skip the top-of-page banner (full-viewport tools like the map). */
const NO_TOP_BANNER_ROUTES = ["/map"];

/**
 * Page-level banner used by the shared layout: one under the header and one
 * above the footer on every page. Full-viewport pages such as the interactive
 * map skip the top one so the map stays flush under the header; they still
 * show the footer banner.
 *
 * The layout stays mounted while readers move between pages, and a unit asks
 * for one ad in its lifetime. Keying the banner by path gives each page view a
 * new unit with its own request. Without it, the first page's answer stuck for
 * the whole visit: one unfilled request hid the banner on every later page.
 */
export function PageBanner({
  className = "",
  position = "bottom",
}: {
  className?: string;
  position?: "top" | "bottom";
}) {
  const pathname = usePathname();
  const matches = (r: string) => pathname === r || pathname.startsWith(`${r}/`);
  if (!adUnitsEnabled || adFreeRoutes.some(matches)) return null;
  if (position === "top" && NO_TOP_BANNER_ROUTES.some(matches)) return null;
  return (
    <div className="mx-auto w-full max-w-6xl px-5">
      <AdBanner key={pathname} className={className} />
    </div>
  );
}
