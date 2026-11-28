import type { Metadata } from "next";
import { AdRails } from "@/components/AdRails";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { RelatedLinks } from "@/components/RelatedLinks";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { itemLocations } from "@/lib/locations";

export const metadata: Metadata = pageMetadata({
  title: "GTA 6 Item Locations: Where to Find Everything",
  description:
    "Where to find items in Grand Theft Auto VI, with a video for each location. Start with the Ski Mask.",
  path: "/locations",
});

export default function LocationsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations" },
        ])}
      />
      <div className="relative mx-auto max-w-5xl px-4 py-12 sm:px-5 sm:py-16">
        <AdRails />
        <p className="text-sm uppercase tracking-wider text-teal">GTA VI Guide</p>
        <h1 className="mt-2 font-display text-4xl sm:text-6xl">
          <span className="gradient-text">Item Locations</span>
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          Where to find items in Grand Theft Auto VI, each with a video showing
          the location in the game.
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {itemLocations.map((l) => (
            <li key={l.slug} className="border border-line bg-surface">
              <Link href={`/locations/${l.slug}`} className="block p-4 hover:bg-background">
                <img
                  src={`https://i.ytimg.com/vi/${l.youtubeId}/hqdefault.jpg`}
                  alt={`${l.name} location in GTA 6`}
                  loading="lazy"
                  className="aspect-video w-full object-cover"
                />
                <h2 className="mt-3 font-display text-xl text-foreground">{l.name}</h2>
                <p className="mt-1 text-sm text-muted">{l.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <RelatedLinks current="guides" className="mx-auto max-w-5xl px-5" />
    </>
  );
}
