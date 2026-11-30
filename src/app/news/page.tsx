import type { Metadata } from "next";
import { AdRails } from "@/components/AdRails";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { RelatedLinks } from "@/components/RelatedLinks";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { news } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "GTA 6 News & Updates: Patch Notes and Announcements",
  description:
    "Latest Grand Theft Auto VI news and updates: new patch notes and fixes, Rockstar announcements, trailers, soundtrack and platform details.",
  path: "/news",
});

export default function NewsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "News & Updates", path: "/news" },
        ])}
      />

      <article className="relative mx-auto max-w-4xl px-5 py-16">
        <AdRails />
        <header>
          <p className="text-sm uppercase tracking-wider text-teal">
            GTA VI Guide
          </p>
          <h1 className="mt-2 font-display text-5xl sm:text-6xl">
            <span className="gradient-text">News &amp; Updates</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Grand Theft Auto VI news, patch notes and game updates, newest first.
            No rumors or leaks.
          </p>
        </header>

        <ol className="mt-12 space-y-6">
          {news.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/news/${item.slug}`}
                className="group block overflow-hidden border border-line bg-surface transition-colors hover:border-accent hover:bg-surface sm:flex"
              >
                <div className="relative aspect-video w-full shrink-0 bg-black sm:aspect-auto sm:w-56">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 224px"
                    className="object-contain"
                  />
                </div>
                <article className="p-7">
                  <time
                    dateTime={item.date}
                    className="text-xs uppercase tracking-wider text-teal"
                  >
                    {item.dateLabel}
                  </time>
                  <h2 className="mt-2 font-display text-2xl">{item.title}</h2>
                  <p className="mt-3 text-lg leading-relaxed text-muted">
                    {item.summary}
                  </p>
                  <span className="mt-4 inline-block text-sm font-semibold text-pink transition-transform group-hover:translate-x-1">
                    Read article →
                  </span>
                </article>
              </Link>
            </li>
          ))}
        </ol>
      </article>
      <RelatedLinks current="news" />
    </>
  );
}
