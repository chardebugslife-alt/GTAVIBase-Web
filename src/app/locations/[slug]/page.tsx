import type { Metadata } from "next";
import { AdRails } from "@/components/AdRails";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { RelatedLinks } from "@/components/RelatedLinks";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { itemLocations, getLocation } from "@/lib/locations";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return itemLocations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocation(slug);
  if (!loc) return {};
  return pageMetadata({
    title: loc.seoTitle,
    description: loc.description,
    path: `/locations/${loc.slug}`,
  });
}

export default async function LocationPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const loc = getLocation(slug);
  if (!loc) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations" },
          { name: loc.name, path: `/locations/${loc.slug}` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: loc.seoTitle,
          description: loc.description,
          dateModified: loc.updated,
        }}
      />
      <article className="relative mx-auto max-w-4xl px-4 py-12 sm:px-5 sm:py-16">
        <AdRails />
        <nav className="text-sm text-muted">
          <Link href="/locations" className="hover:underline">
            Locations
          </Link>{" "}
          / <span className="text-foreground">{loc.name}</span>
        </nav>
        <h1 className="mt-3 font-display text-4xl sm:text-6xl">
          <span className="gradient-text">{loc.name} Location</span>
        </h1>

        <div className="mt-8 aspect-video w-full overflow-hidden bg-black">
          <iframe
            className="h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${loc.youtubeId}`}
            title={`${loc.name} location in GTA 6`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <p className="mt-2 text-sm text-muted">
          <a
            href={`https://youtu.be/${loc.youtubeId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-pink hover:underline"
          >
            Watch on YouTube
          </a>
        </p>

        <div className="mt-8 max-w-3xl space-y-4 text-lg leading-relaxed text-muted">
          {loc.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted">
          Looking for more? Browse the{" "}
          <Link href="/map" className="font-semibold text-pink hover:underline">
            interactive GTA 6 map
          </Link>
          .
        </p>
      </article>
      <RelatedLinks current="guides" className="mx-auto max-w-5xl px-5" />
    </>
  );
}
