import type { Metadata } from "next";
import { AdRails } from "@/components/AdRails";
import Link from "next/link";
import { SiteImage } from "@/components/SiteImage";
import { JsonLd } from "@/components/JsonLd";
import { RelatedLinks } from "@/components/RelatedLinks";
import { AdBreak } from "@/components/AdUnit";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { absoluteUrl, editorial } from "@/lib/site";
import { howToArticles, howToHubIntro } from "@/lib/how-to";
import { itemLocations } from "@/lib/locations";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "GTA 6 How-To Guides: Step-by-Step With Screenshots",
    description:
      "GTA 6 how-to guides with screenshots and quick answers, starting with how to repair your vehicle. New guides added regularly.",
    path: "/how-to",
  }),
  keywords: [
    "gta 6 how to",
    "gta 6 how-to guides",
    "gta 6 guides",
    "gta 6 tips",
    "gta 6 tutorials",
    "gta vi how to",
    ...howToArticles.flatMap((a) => a.keywords),
  ],
};

export default function HowToHubPage() {
  const latest = howToArticles.reduce(
    (max, a) => (a.updated > max ? a.updated : max),
    howToArticles[0].updated,
  );
  const hubLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "GTA 6 How-To Guides",
    description: howToHubIntro,
    url: absoluteUrl("/how-to"),
    dateModified: latest,
    about: { "@type": "VideoGame", name: "Grand Theft Auto VI" },
    publisher: { "@type": "Organization", name: "GTA VI Base", url: absoluteUrl("/") },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: howToArticles.map((a, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: absoluteUrl(`/how-to/${a.slug}`),
        name: a.title,
        image: absoluteUrl(a.thumbnail.src),
      })),
    },
  };

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "How-to", path: "/how-to" },
        ])}
      />
      <JsonLd data={hubLd} />

      <section className="relative mx-auto max-w-4xl px-5 py-16">
        <AdRails />
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <Link href="/" className="hover:underline">
            Home
          </Link>{" "}
          / <span className="text-foreground">How-to</span>
        </nav>
        <header className="mt-3">
          <h1 className="font-display text-5xl sm:text-6xl">
            <span className="gradient-text">GTA 6 How-To Guides</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            {howToHubIntro}
          </p>
          <p className="mt-3 text-sm text-muted">{editorial.author}</p>
        </header>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {howToArticles.map((a) => (
            <li key={a.slug}>
              <Link
                href={`/how-to/${a.slug}`}
                className="block h-full overflow-hidden border border-line bg-surface transition-colors hover:border-teal"
              >
                <SiteImage
                  src={a.thumbnail.src}
                  alt={a.thumbnail.alt}
                  width={800}
                  height={450}
                  sizes="(min-width: 640px) 432px, calc(100vw - 40px)"
                  className="aspect-video w-full object-cover"
                />
                <div className="p-5">
                  <h2 className="font-display text-2xl">{a.title}</h2>
                  <p className="mt-2 leading-relaxed text-muted">{a.quickAnswer}</p>
                  <span className="mt-3 inline-block text-sm text-pink">
                    Read the guide &rarr;
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        {/* Item locations used to have their own hub at /locations, which held
            a single card. They live here now; /locations 301s to this page. */}
        <section id="item-locations" aria-labelledby="item-locations-h" className="mt-14 scroll-mt-24">
          <h2 id="item-locations-h" className="font-display text-3xl">
            Item locations
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted">
            Where to find gear and items in Leonida, each with our own video of
            the spot in the game.
          </p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {itemLocations.map((l) => (
              <li key={l.slug}>
                <Link
                  href={`/locations/${l.slug}`}
                  className="block h-full overflow-hidden border border-line bg-surface transition-colors hover:border-teal"
                >
                  {/* Thumbnail of our own YouTube video for this location. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://i.ytimg.com/vi/${l.youtubeId}/hqdefault.jpg`}
                    alt={`Video still: the ${l.name} location in GTA 6`}
                    width={480}
                    height={360}
                    loading="lazy"
                    className="aspect-video w-full object-cover"
                  />
                  <div className="p-5">
                    <h3 className="font-display text-2xl">{l.name} location</h3>
                    <p className="mt-2 leading-relaxed text-muted">{l.summary}</p>
                    <span className="mt-3 inline-block text-sm text-pink">
                      Watch and read &rarr;
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <AdBreak />
      </section>
      <RelatedLinks current="howTo" />
    </>
  );
}
