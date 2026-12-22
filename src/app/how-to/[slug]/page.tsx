import type { Metadata } from "next";
import { AdRails } from "@/components/AdRails";
import Link from "@/components/SiteLink";
import { SiteImage } from "@/components/SiteImage";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { DataTable } from "@/components/DataTable";
import { FaqGrid } from "@/components/FaqGrid";
import { RelatedLinks } from "@/components/RelatedLinks";
import { RichText } from "@/components/RichText";
import { AdBreak } from "@/components/AdUnit";
import { pageMetadata, breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo";
import { absoluteUrl, editorial } from "@/lib/site";
import { howToArticles, getHowToArticle, type HowToFigure } from "@/lib/how-to";

type Params = { slug: string };

function Figure({ image, priority = false }: { image: HowToFigure; priority?: boolean }) {
  return (
    <figure className="mt-6 max-w-3xl">
      <SiteImage
        src={image.src}
        alt={image.alt}
        width={1600}
        height={900}
        sizes="(min-width: 808px) 768px, calc(100vw - 40px)"
        priority={priority}
        className="h-auto w-full rounded-xl border border-white/10"
      />
      {image.caption && (
        <figcaption className="mt-2 text-sm text-muted">{image.caption}</figcaption>
      )}
    </figure>
  );
}

export function generateStaticParams(): Params[] {
  return howToArticles.map((a) => ({ slug: a.slug }));
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = getHowToArticle(slug);
  if (!a) return {};
  return {
    ...pageMetadata({
      title: a.seoTitle,
      description: a.description,
      path: `/how-to/${a.slug}`,
      type: "article",
      publishedTime: a.published,
      image: a.thumbnail.src,
    }),
    keywords: a.keywords,
  };
}

export default async function HowToArticlePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const a = getHowToArticle(slug);
  if (!a) notFound();

  const url = absoluteUrl(`/how-to/${a.slug}`);
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    abstract: a.quickAnswer,
    url,
    mainEntityOfPage: url,
    datePublished: a.published,
    dateModified: a.updated,
    keywords: a.keywords.join(", "),
    inLanguage: "en",
    image: (a.hero ? [a.hero.src, a.thumbnail.src] : [a.thumbnail.src]).map(absoluteUrl),
    thumbnailUrl: absoluteUrl(a.thumbnail.src),
    about: { "@type": "VideoGame", name: "Grand Theft Auto VI" },
    author: { "@type": "Organization", name: editorial.author },
    publisher: { "@type": "Organization", name: "GTA VI Base", url: absoluteUrl("/") },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "[data-quick-answer]"],
    },
  };
  const howToLd = a.methods.map((m) => ({
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `${a.title}: ${m.heading}`,
    description: m.summary,
    url: `${url}#${m.id}`,
    step: m.steps.map((text, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: text,
      text,
      url: `${url}#${m.id}`,
      ...(m.stepImages?.[i] ? { image: absoluteUrl(m.stepImages[i].src) } : {}),
    })),
  }));

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "How-to", path: "/how-to" },
          { name: a.title, path: `/how-to/${a.slug}` },
        ])}
      />
      <JsonLd data={articleLd} />
      {howToLd.map((d) => (
        <JsonLd key={d.url} data={d} />
      ))}
      <JsonLd data={faqPageJsonLd(a.faq)} />

      <article className="relative mx-auto max-w-4xl px-5 py-16">
        <AdRails />
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <Link href="/how-to" className="hover:underline">
            How-to
          </Link>{" "}
          / <span className="text-foreground">{a.title}</span>
        </nav>
        <header className="mt-3">
          <h1 className="font-display text-4xl sm:text-6xl">
            <span className="gradient-text">{a.title}</span>
          </h1>
          <p className="mt-3 text-sm text-muted">
            Updated <time dateTime={a.updated}>{formatDate(a.updated)}</time>{" "}
            &middot; {editorial.author}
          </p>
          <p
            data-quick-answer
            className="mt-6 max-w-3xl border-l-2 border-teal pl-4 text-lg leading-relaxed text-foreground"
          >
            <strong>Quick answer:</strong> {a.quickAnswer}
          </p>
          {a.hero && <Figure image={a.hero} priority />}
        </header>

        {a.methods.map((m) => (
          <section
            key={m.id}
            id={m.id}
            aria-labelledby={`${m.id}-h`}
            className="mt-12 scroll-mt-24"
          >
            <h2 id={`${m.id}-h`} className="font-display text-3xl">
              {m.heading}
            </h2>
            <p className="mt-3 max-w-3xl text-lg leading-relaxed text-muted">
              {m.summary}
            </p>
            <ol className="mt-4 max-w-3xl list-decimal space-y-1.5 pl-6 leading-relaxed text-muted">
              {m.steps.map((s, i) => {
                const img = m.stepImages?.[i];
                return (
                  <li key={s}>
                    {s}
                    {img && (
                      <SiteImage
                        src={img.src}
                        alt={img.alt}
                        width={2000}
                        height={1133}
                        sizes="(min-width: 808px) 768px, calc(100vw - 40px)"
                        priority={i === 0}
                        className="mt-3 h-auto w-full rounded-xl border border-white/10"
                      />
                    )}
                    {i === 2 && <AdBreak className="list-none" />}
                  </li>
                );
              })}
            </ol>
          </section>
        ))}

        {a.sections?.map((sec) => (
          <section
            key={sec.id}
            id={sec.id}
            aria-labelledby={`${sec.id}-h`}
            className="mt-12 scroll-mt-24"
          >
            <h2 id={`${sec.id}-h`} className="font-display text-3xl">
              {sec.heading}
            </h2>
            {sec.paragraphs?.map((t) => (
              <p key={t} className="mt-3 max-w-3xl text-lg leading-relaxed text-muted">
                <RichText text={t} />
              </p>
            ))}
            {sec.table && (
              <div className="max-w-3xl">
                <DataTable {...sec.table} />
              </div>
            )}
            {sec.list && (
              <ul className="mt-3 max-w-3xl list-disc space-y-1.5 pl-6 leading-relaxed text-muted">
                {sec.list.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            )}
            {sec.image && <Figure image={sec.image} />}
          </section>
        ))}

        <section aria-labelledby="faq-h" className="mt-16">
          <h2 id="faq-h" className="font-display text-3xl">
            Frequently asked questions
          </h2>
          <FaqGrid items={a.faq} className="mt-6" />
        </section>

        <AdBreak />
      </article>
      <RelatedLinks current="howTo" />
    </>
  );
}
