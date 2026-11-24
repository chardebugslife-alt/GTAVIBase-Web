import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { InteractiveMap } from "@/components/InteractiveMap";
import { pageMetadata, breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { settingFaqs } from "@/lib/data";
import { mapGroups, mapTotals, whereAnswer } from "@/lib/map-seo";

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

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-5 sm:py-16">
        <h2 className="font-display text-3xl sm:text-4xl">Where can I find&hellip; in GTA 6?</h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
          The map above plots {mapTotals.markers.toLocaleString("en-US")} locations in{" "}
          {mapTotals.categories} categories across Vice City and the rest of Leonida. Drag to
          pan, scroll or pinch to zoom, and use the filters to show or hide any category.
          Nearby pins group into numbered zones that split apart as you zoom in. Below, every
          category has a quick answer and a link that opens the map filtered to it. Positions
          are community-compiled and may change as the game is explored.
        </p>

        {mapGroups.map((g) => (
          <section key={g.id} id={g.id} className="mt-12" aria-labelledby={`${g.id}-h`}>
            <h2 id={`${g.id}-h`} className="font-display text-2xl sm:text-3xl">
              {g.name} locations in GTA 6
            </h2>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {g.categories.map((c) => (
                <article key={c.id} id={c.id} className="rounded-xl border border-line p-5">
                  <h3 className="text-lg font-semibold">Where to find {c.name.toLowerCase()} in GTA 6</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{whereAnswer(c)}</p>
                  {c.names.length > 1 && (
                    <p className="mt-3 text-sm leading-relaxed text-secondary">
                      {c.names.join(" · ")}
                      {c.more > 0 ? ` · and ${c.more} more` : ""}
                    </p>
                  )}
                  <Link
                    href={c.href}
                    className="mt-4 inline-block text-sm font-semibold text-accent-deep underline"
                  >
                    Show {c.name.toLowerCase()} on the map
                  </Link>
                </article>
              ))}
            </div>
          </section>
        ))}

        <section className="mt-16" aria-labelledby="faq-h">
          <h2 id="faq-h" className="font-display text-2xl sm:text-3xl">
            GTA 6 map questions
          </h2>
          <div className="mt-5 space-y-3">
            {mapFaqs.map((f) => (
              <details key={f.question} className="rounded-xl border border-line p-4">
                <summary className="cursor-pointer font-semibold">{f.question}</summary>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
