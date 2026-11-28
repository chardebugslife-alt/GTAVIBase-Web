import type { Metadata } from "next";
import { AdRails } from "@/components/AdRails";
import { Fragment } from "react";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { RelatedLinks } from "@/components/RelatedLinks";
import { pageMetadata, breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo";
import { absoluteUrl, editorial } from "@/lib/site";
import {
  guideQuestions,
  guideCategories,
  guidesPublishedAt,
  guidesLaunchLabel,
} from "@/lib/guides";
import { AdBreak } from "@/components/AdUnit";

export const metadata: Metadata = pageMetadata({
  title: "GTA 6 Guides & How-To: Coming Nov 19",
  description:
    "GTA 6 how-to and where-to guides: making money, heists, cheats, collectibles, cars, switching characters, saves and more. What Rockstar has confirmed now, tested walkthroughs on November 19.",
  path: "/guides",
});

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function guidesJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "GTA 6 Guides and How-To",
    url: absoluteUrl("/guides"),
    dateModified: guidesPublishedAt,
    isPartOf: { "@type": "WebSite", name: "GTA VI Base", url: absoluteUrl("/") },
    author: { "@type": "Organization", name: editorial.author },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: guideQuestions.map((q, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: q.question,
        url: absoluteUrl(`/guides#${q.id}`),
      })),
    },
  };
}

export default function GuidesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
        ])}
      />
      <JsonLd data={guidesJsonLd()} />
      <JsonLd
        data={faqPageJsonLd(
          guideQuestions.map((q) => ({ question: q.question, answer: q.known })),
        )}
      />

      <article className="relative mx-auto max-w-4xl px-5 py-16">
        <AdRails />
        <header>
          <p className="text-sm uppercase tracking-wider text-teal">GTA VI Guide</p>
          <h1 className="mt-2 font-display text-5xl sm:text-6xl">
            <span className="gradient-text">GTA 6 Guides &amp; How-To</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            The questions players ask most about every GTA, from making money to
            finding collectibles, rewritten for Grand Theft Auto VI. Each one has
            what Rockstar has actually confirmed today. The game launched on{" "}
            <strong className="text-foreground">{guidesLaunchLabel}</strong>, and
            we add tested walkthroughs here as we verify them.
          </p>
        </header>

        <section aria-labelledby="how-heading" className="mt-10 max-w-3xl">
          <h2 id="how-heading" className="font-display text-3xl">
            How this guide hub works
          </h2>
          <div className="mt-4 space-y-4 text-lg leading-relaxed text-muted">
            <p>
              GTA players ask the same things every release: how to earn money,
              where the hidden items are, which vehicles to chase, how to move
              between characters. Before launch nobody can answer most of those
              honestly, and sites that do are guessing. We answer with what is
              confirmed, say &ldquo;not announced&rdquo; when it is not, and link
              to the page that holds the detail.
            </p>
            <p>
              On launch day we replace each entry with a tested guide written
              from the finished game. Every entry below is a stable link, so
              bookmark the ones you care about.
            </p>
          </div>
          <nav aria-label="Guide categories" className="mt-6 flex flex-wrap gap-2">
            {guideCategories.map((c) => (
              <a
                key={c}
                href={`#${slug(c)}`}
                className="border border-line bg-surface px-3 py-1.5 text-sm text-muted hover:text-foreground"
              >
                {c}
              </a>
            ))}
          </nav>
        </section>

        {guideCategories.map((cat, i) => (

          <Fragment key={cat}>
            {i > 0 && i % 2 === 0 && <AdBreak />}          <section
              key={cat}
              id={slug(cat)}
              aria-labelledby={`${slug(cat)}-h`}
              className="mt-14 scroll-mt-24"
            >
              <h2 id={`${slug(cat)}-h`} className="font-display text-3xl">
                {cat}
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {guideQuestions
                  .filter((q) => q.category === cat)
                  .map((q) => (
                    <div
                      key={q.id}
                      id={q.id}
                      className="scroll-mt-24 border border-line bg-surface p-5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-semibold text-foreground">{q.question}</h3>
                        <span className="text-xs uppercase tracking-wider text-teal">
                          {q.status === "coming"
                            ? `Full guide ${guidesLaunchLabel}`
                            : "Live"}
                        </span>
                      </div>
                      <p className="mt-3 leading-relaxed text-muted">{q.known}</p>
                      {q.link && (
                        <p className="mt-3 text-sm">
                          <Link
                            href={q.link.href}
                            className="font-semibold text-pink hover:underline"
                          >
                            {q.link.label} &rarr;
                          </Link>
                        </p>
                      )}
                    </div>
                  ))}
              </div>
            </section>
          </Fragment>
        ))}

        <section className="mt-14 border-t border-line pt-6">
          <h2 className="text-xs uppercase tracking-wider text-teal">About these answers</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Written by {editorial.author}. Last checked November 8, 2026 against
            Rockstar Games&rsquo; official announcements. Claims marked
            &ldquo;not announced&rdquo; will be updated the day Rockstar or the
            released game answers them.
          </p>
        </section>
      </article>
      <RelatedLinks current="guides" />
    </>
  );
}
