import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { FaqGrid } from "@/components/FaqGrid";
import { JsonLd } from "@/components/JsonLd";
import { InteractiveMap } from "@/components/InteractiveMap";
import { pageMetadata, breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { settingFaqs } from "@/lib/data";
import { mapGroups, mapTotals, whereAnswer, mapMaterialIcons } from "@/lib/map-seo";
import { GROUP_ICON, isBlip, materialName } from "@/lib/map-icons";
import { AdBreak } from "@/components/AdUnit";

/** One font request for the whole page, shared with the interactive map (id
 *  "msr-font", which the map checks before adding its own). Names must be sorted. */
const iconNames = [
  ...new Set([
    "location_on", "tune", "chevron_left", "chevron_right", "expand_more", "check", "remove", "search", "close",
    ...Object.values(GROUP_ICON),
    ...mapMaterialIcons,
  ]),
]
  .sort()
  .join(",");

/** Shared tile: every icon sits on a soft tint of its own colour. */
const tint = (color: string) => ({
  background: `color-mix(in srgb, ${color} 14%, transparent)`,
});

/** Game blip artwork where it exists, otherwise a Material glyph in the category colour. */
function CategoryIcon({ icon, color }: { icon: string; color: string }) {
  return (
    <span
      aria-hidden
      className="grid h-11 w-11 shrink-0 place-items-center rounded-xl"
      style={tint(color)}
    >
      {isBlip(icon) ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`/map-icons/${icon}.webp`} alt="" width={26} height={30} loading="lazy" />
      ) : (
        <span className="msr text-[26px]" style={{ color }}>
          {materialName(icon)}
        </span>
      )}
    </span>
  );
}

export const metadata: Metadata = pageMetadata({
  title: "GTA 6 Map: Where to Find Every Location, Collectible & Secret",
  description: `Where can I find it in GTA 6? Search our interactive GTA VI map of Vice City and Leonida: ${mapTotals.markers.toLocaleString("en-US")} locations across ${mapTotals.categories} categories, including banks, safes, collectibles, vehicles, weapons, food and more.`,
  path: "/map",
});

// Questions people actually type, built from the map's own categories.
const featuredGroups = ["robberies", "collectibles", "properties", "vehicles", "weapons", "collectible-cards"];
const featured = featuredGroups
  .flatMap((id) => mapGroups.find((g) => g.id === id)?.categories ?? [])
  .slice(0, 30);
const mapFaqs = [
  ...featured.map((c) => ({
    question: `Where can I find ${c.name.toLowerCase()} in GTA 6?`,
    answer: whereAnswer(c),
  })),
  {
    question: "Is there an interactive map for GTA 6?",
    answer: `Yes. This page is a free interactive GTA VI map with ${mapTotals.markers.toLocaleString("en-US")} marked locations in ${mapTotals.categories} categories. Search for a place, filter by category, and click any pin for details.`,
  },
  ...settingFaqs,
];

export default function MapPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Map", path: "/map" },
        ])}
      />
      <JsonLd data={faqPageJsonLd(mapFaqs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "GTA 6 Interactive Map",
          url: absoluteUrl("/map"),
          applicationCategory: "GameApplication",
          operatingSystem: "Any",
          browserRequirements: "Requires JavaScript",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          about: { "@type": "VideoGame", name: "Grand Theft Auto VI" },
        }}
      />
      <h1 className="sr-only">GTA 6 Map: where to find every location, collectible and secret</h1>
      <InteractiveMap />

      {/* Material Symbols for categories without game blip artwork; only the
          glyphs used below are requested (names must be sorted). */}
      <link
        id="msr-font"
        rel="stylesheet"
        href={`https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,500,1,0&display=block&icon_names=${iconNames}`}
      />

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-5 sm:py-16">
        <h2 className="font-display text-3xl sm:text-4xl">Browse the GTA 6 map by category</h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
          {mapTotals.markers.toLocaleString("en-US")} locations in {mapTotals.categories}{" "}
          categories across Vice City and Leonida. Pick one to open the map filtered to it.
          Positions are community-compiled and may change as the game is explored.
        </p>

        {mapGroups.map((g, i) => (

          <Fragment key={g.id}>
            {i > 0 && i % 3 === 0 && <AdBreak />}          <section key={g.id} id={g.id} className="mt-10" aria-labelledby={`${g.id}-h`}>
              <div className="flex items-center gap-3 border-b border-line pb-3">
                <span
                  aria-hidden
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-xl"
                  style={tint(g.color)}
                >
                  <span className="msr text-[26px]" style={{ color: g.color }}>
                    {GROUP_ICON[g.id] ?? "location_on"}
                  </span>
                </span>
                <h2 id={`${g.id}-h`} className="text-xl font-semibold sm:text-2xl">
                  {g.name}
                </h2>
                <span className="ml-auto text-sm text-muted">
                  {g.categories.reduce((n, c) => n + c.count, 0).toLocaleString("en-US")} locations
                </span>
              </div>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {g.categories.map((c) => (
                  <li key={c.id} id={c.id}>
                    <Link
                      href={c.href}
                      title={`Show ${c.name.toLowerCase()} on the GTA 6 map`}
                      className="group flex items-center gap-3 rounded-xl border border-line px-4 py-3 transition-colors hover:border-accent-deep hover:bg-surface"
                    >
                      <CategoryIcon icon={c.icon} color={c.color} />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-semibold">{c.name}</span>
                        <span className="block text-sm text-muted">
                          {c.count.toLocaleString("en-US")} {c.count === 1 ? "location" : "locations"}
                        </span>
                      </span>
                      <span
                        aria-hidden
                        className="msr text-[20px] text-muted transition-transform group-hover:translate-x-0.5"
                      >
                        chevron_right
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </Fragment>
        ))}

        <section className="mt-16" aria-labelledby="faq-h">
          <h2 id="faq-h" className="font-display text-2xl sm:text-3xl">
            GTA 6 map questions
          </h2>
          <FaqGrid items={mapFaqs} className="mt-5" />
        </section>
      </div>
    </>
  );
}
