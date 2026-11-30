import type { Metadata } from "next";
import { AdRails } from "@/components/AdRails";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { FaqGrid } from "@/components/FaqGrid";
import { RelatedLinks } from "@/components/RelatedLinks";
import { Byline } from "@/components/Byline";
import { Countdown } from "@/components/Countdown";
import { AdInArticle } from "@/components/AdUnit";
import {
  pageMetadata,
  breadcrumbJsonLd,
  newsArticleJsonLd,
  articleEventJsonLd,
  isPastEvent,
  faqPageJsonLd,
} from "@/lib/seo";
import { news } from "@/lib/data";

type Params = { slug: string };

/** Prerender one static page per article. */
export function generateStaticParams(): Params[] {
  return news.map((a) => ({ slug: a.slug }));
}

function getArticle(slug: string) {
  return news.find((a) => a.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  return {
    ...pageMetadata({
    title: article.metaTitle ?? `${article.title} — GTA VI News & Updates`,
    description: article.summary,
    path: `/news/${article.slug}`,
    image: article.image,
    type: "article",
    publishedTime: article.date,
    }),
    ...(article.keywords ? { keywords: article.keywords } : {}),
  };
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const eventJsonLd = articleEventJsonLd(article);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "News & Updates", path: "/news" },
          { name: article.title, path: `/news/${article.slug}` },
        ])}
      />
      <JsonLd data={newsArticleJsonLd(article)} />
      {eventJsonLd && <JsonLd data={eventJsonLd} />}
      {article.faq && <JsonLd data={faqPageJsonLd(article.faq)} />}

      <article className="relative mx-auto max-w-3xl px-5 py-16">
        <AdRails />
        <nav className="text-sm text-muted">
          <Link href="/news" className="text-pink hover:underline">
            ← All news &amp; updates
          </Link>
        </nav>

        <header className="mt-6">
          <time
            dateTime={article.date}
            className="text-xs uppercase tracking-wider text-teal"
          >
            {article.dateLabel}
          </time>
          <h1 className="mt-2 font-display text-4xl leading-tight sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            {article.summary}
          </p>
          <Byline
            date={article.updated ?? article.date}
            dateLabel={article.updatedDateLabel ?? article.dateLabel}
            updatedLabel={article.updatedLabel}
          />
          {article.updatedLabel && (
            <p className="mt-3 border border-line bg-surface px-4 py-2 text-sm text-muted">
              {article.updatedLabel}
            </p>
          )}
        </header>

        <figure className="relative mt-8 aspect-[16/9] w-full overflow-hidden border border-line bg-black">
          <Image
            src={article.image}
            alt={article.imageAlt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-contain"
          />
          <figcaption className="absolute bottom-0 right-0 bg-black/60 px-2 py-1 text-[10px] text-muted">
            <a
              href={article.imageCreditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              {article.imageCredit}
            </a>
          </figcaption>
        </figure>

        {article.event && !isPastEvent(article.event.startsAt) && (
          <section
            aria-labelledby="premiere-countdown"
            className="mt-10 border border-line bg-surface p-6"
          >
            <h2
              id="premiere-countdown"
              className="text-sm uppercase tracking-wider text-muted"
            >
              Countdown to {article.event.name}
            </h2>
            <p className="mt-1 font-display text-xl">
              {article.event.startsAtLabel}
            </p>
            <div className="mt-4">
              <Countdown
                target={article.event.startsAt}
                label={article.event.name}
              />
            </div>
            <a
              href={article.event.watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-semibold text-pink hover:underline"
            >
              {article.event.watchLabel} →
            </a>
          </section>
        )}

        <section
          aria-labelledby="key-points"
          className="mt-10 border border-line bg-surface p-6"
        >
          <h2
            id="key-points"
            className="font-display text-sm uppercase tracking-wider text-teal"
          >
            Key points
          </h2>
          <ul className="mt-4 space-y-2">
            {article.keyPoints.map((point) => (
              <li
                key={point}
                className="flex gap-3 text-sm leading-relaxed text-body"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pink" />
                {point}
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-10 space-y-5 text-lg leading-relaxed text-muted">
          {article.body.map((paragraph, i) => (
            <div key={i} className="space-y-5">
              {/* A "## " prefix marks a section heading within the body. */}
              {paragraph.startsWith("## ") ? (
                <h2 className="pt-6 font-display text-2xl leading-snug text-foreground">
                  {paragraph.slice(3)}
                </h2>
              ) : (
                <p>{paragraph}</p>
              )}
              {article.figures
                ?.filter((f) => f.afterParagraph === i + 1)
                .map((figure) => (
                  <figure key={figure.src} className="pt-3">
                    <div className="relative aspect-[16/9] w-full overflow-hidden border border-line bg-black">
                      <Image
                        src={figure.src}
                        alt={figure.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 768px"
                        className="object-contain"
                      />
                    </div>
                    <figcaption className="mt-3 text-sm leading-relaxed text-faint">
                      {figure.caption}{" "}
                      <a
                        href={figure.creditUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {figure.credit}
                      </a>
                    </figcaption>
                  </figure>
                ))}
            </div>
          ))}
        </div>

        <AdInArticle className="mt-10" />

        {article.related && article.related.length > 0 && (
          <section
            aria-labelledby="related"
            className="mt-12 border-t border-line pt-6"
          >
            <h2
              id="related"
              className="font-display text-sm uppercase tracking-wider text-teal"
            >
              Related on GTA VI Base
            </h2>
            <ul className="mt-4 space-y-3">
              {article.related.map((link) => (
                <li key={link.href} className="text-sm">
                  <Link
                    href={link.href}
                    className="font-semibold text-pink hover:underline"
                  >
                    {link.label} →
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {article.patchNotes && (
          <section aria-labelledby="patch-notes" className="mt-12">
            <h2
              id="patch-notes"
              className="font-display text-3xl leading-snug"
            >
              {article.patchNotesHeading ?? "Patch notes"}
            </h2>
            {article.patchNotes.map((section) => (
              <div key={section.heading} className="mt-8">
                <h3 className="font-display text-xl text-foreground">
                  {section.heading}
                </h3>
                <ul className="mt-3 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted marker:text-pink">
                  {section.items.map((item) =>
                    typeof item === "string" ? (
                      <li key={item}>{item}</li>
                    ) : (
                      <li key={item.text}>
                        {item.text}
                        <ul className="mt-2 list-[circle] space-y-1 pl-6">
                          {item.sub.map((sub) => (
                            <li key={sub}>{sub}</li>
                          ))}
                        </ul>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            ))}
          </section>
        )}

        {article.faq && (
          <section aria-labelledby="faq-h" className="mt-14">
            <h2 id="faq-h" className="font-display text-3xl">
              Frequently asked questions
            </h2>
            <FaqGrid items={article.faq} className="mt-6" />
          </section>
        )}

        {article.sources.length === 0 ? (
          article.sourceNote && (
            <p className="mt-12 border-t border-line pt-6 text-sm text-muted">
              {article.sourceNote}
            </p>
          )
        ) : (
        <section
          aria-labelledby="sources"
          className="mt-12 border-t border-line pt-6"
        >
          <h2
            id="sources"
            className="font-display text-sm uppercase tracking-wider text-teal"
          >
            Sources &amp; credits
          </h2>
          <p className="mt-2 text-sm text-muted">
            {article.sourceNote ??
              "Every fact on this page is drawn from official Rockstar Games sources."}
          </p>
          <ul className="mt-4 space-y-3">
            {article.sources.map((source) => (
              <li key={source.url} className="text-sm">
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-pink hover:underline"
                >
                  {source.title}
                </a>
                <span className="text-muted"> — {source.publisher}</span>
              </li>
            ))}
          </ul>
        </section>
        )}
      </article>
      <RelatedLinks current="news" className="mx-auto max-w-3xl px-5" />
    </>
  );
}
