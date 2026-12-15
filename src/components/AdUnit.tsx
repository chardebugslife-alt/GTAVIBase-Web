"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { adFreeRoutes, adsConfig, adUnitsEnabled } from "@/lib/ads";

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
}: AdUnitProps) {
  const pushed = useRef(false);

  useEffect(() => {
    if (!adUnitsEnabled || !slot || pushed.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      // AdSense throws if the script hasn't loaded yet or an ad blocker is
      // present; failing silently keeps the page fully functional.
    }
  }, [slot]);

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
        className="adsbygoogle block"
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
export function AdBanner({ className = "" }: { className?: string }) {
  return (
    <AdUnit
      slot={adsConfig.slots.horizontal}
      format="horizontal"
      responsive={false}
      className={className}
      style={BANNER_STYLE}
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

/** Fluid in-article unit that blends into a content column. */
export function AdInArticle({ className = "" }: { className?: string }) {
  // Without a dedicated fluid in-article unit, use the responsive banner unit.
  if (!adsConfig.slots.inArticle) {
    return <AdUnit slot={adsConfig.slots.horizontal} format="horizontal" responsive={false} className={className} style={BANNER_STYLE} />;
  }
  return (
    <AdUnit
      slot={adsConfig.slots.inArticle}
      format="fluid"
      layout="in-article"
      className={className}
    />
  );
}

/**
 * Banner placed between content sections on long pages. Margin lives on the ad
 * itself, so when ads are off the gap disappears with it.
 */
export function AdBreak({ className = "" }: { className?: string }) {
  return <AdBanner className={`my-8 sm:my-12 ${className}`} />;
}

/** Routes that skip the top-of-page banner (full-viewport tools like the map). */
const NO_TOP_BANNER_ROUTES = ["/map"];

/**
 * Page-level banner used by the shared layout: one under the header and one
 * above the footer on every page. Full-viewport pages such as the interactive
 * map skip the top one so the map stays flush under the header; they still
 * show the footer banner.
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
      <AdBanner className={className} />
    </div>
  );
}
