import type { Metadata } from "next";
import { AdRails } from "@/components/AdRails";
import { AdBreak } from "@/components/AdUnit";
import { DataTable } from "@/components/DataTable";
import { FaqGrid } from "@/components/FaqGrid";
import { JsonLd } from "@/components/JsonLd";
import { RelatedLinks } from "@/components/RelatedLinks";
import { RichText } from "@/components/RichText";
import { SiteImage } from "@/components/SiteImage";
import { pageMetadata, breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo";
import { absoluteUrl, editorial } from "@/lib/site";
import { topicGuides, type GuideBlock, type GuideFigure, type GuideSlug } from "@/lib/topic-guides";

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function Figure({ image, priority = false }: { image: GuideFigure; priority?: boolean }) {
  return (
    <figure className="mt-6 max-w-3xl">
      <SiteImage
        src={image.src}
        alt={image.alt}
        width={1600}
        height={image.height ?? 900}
        sizes="(min-width: 808px) 768px, calc(100vw - 40px)"
        priority={priority}
        className="h-auto w-full rounded-xl border border-white/10"
      />
      <figcaption className="mt-2 text-sm text-muted">{image.caption}</figcaption>
    </figure>
  );
}

function Block({ block }: { block: GuideBlock }) {
  switch (block.type) {
    case "h3":
      return <h3 className="mt-8 text-xl font-semibold">{block.text}</h3>;
    case "ul":
    case "ol": {
      const List = block.type;
      return (
        <List
          className={`mt-4 max-w-3xl space-y-2 pl-6 text-lg leading-relaxed text-muted ${
            block.type === "ul" ? "list-disc" : "list-decimal"
          }`}
        >
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "table":
      return <DataTable head={block.head} rows={block.rows} />;
    case "figure":
      return <Figure image={block} />;
    case "downloads":
      return (
        <div className="mt-6 max-w-3xl">
          <div className="flex flex-wrap gap-3">
            {block.links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener" className="btn-accent">
                {link.label}
              </a>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted">{block.note}</p>
        </div>
      );
    case "tip":
      return (
        <p className="mt-5 max-w-3xl border-l-2 border-accent bg-accent-wash px-5 py-4 leading-relaxed text-secondary">
          <RichText text={block.text} />
        </p>
      );
    default:
      return (
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">
          <RichText text={block.text} />
        </p>
      );
  }
}

/** Page metadata for a topic guide, including its own share picture. */
export function topicGuideMetadata(slug: GuideSlug): Metadata {
  const g = topicGuides[slug];
  return {
    ...pageMetadata({
      title: g.seoTitle,
      description: g.description,
      path: `/${slug}`,
      type: "article",
      publishedTime: g.published,
      image: g.hero.src,
    }),
    keywords: g.keywords,
  };
}

/** Long-form reference page: quick answer, sections, FAQ and structured data. */
export function TopicGuide({ slug }: { slug: GuideSlug }) {
  const g = topicGuides[slug];
  const url = absoluteUrl(`/${slug}`);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: g.label, path: `/${slug}` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: g.title,
          description: g.description,
          abstract: g.quickAnswer,
          url,
          mainEntityOfPage: url,
          datePublished: g.published,
          dateModified: g.updated,
          keywords: g.keywords.join(", "),
          inLanguage: "en",
          image: absoluteUrl(g.hero.src),
          about: { "@type": "VideoGame", name: "Grand Theft Auto VI" },
          author: { "@type": "Organization", name: editorial.author },
          publisher: { "@type": "Organization", name: "GTA VI Base", url: absoluteUrl("/") },
          speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: ["h1", "[data-quick-answer]"],
          },
        }}
      />
      <JsonLd data={faqPageJsonLd(g.faq)} />

      <article className="relative mx-auto max-w-4xl px-5 py-16">
        <AdRails />
        <header>
          <p className="text-sm uppercase tracking-wider text-teal">GTA VI Guide</p>
          <h1 className="mt-2 font-display text-4xl sm:text-6xl">
            <span className="gradient-text">{g.title}</span>
          </h1>
          <p className="mt-3 text-sm text-muted">
            Updated <time dateTime={g.updated}>{formatDate(g.updated)}</time> &middot; {editorial.author}
          </p>
          {g.warning && (
            <p className="mt-5 max-w-3xl border border-line bg-surface px-5 py-3 font-semibold">
              {g.warning}
            </p>
          )}
          <p
            data-quick-answer
            className="mt-6 max-w-3xl border-l-2 border-teal pl-4 text-lg leading-relaxed text-foreground"
          >
            <strong>Quick answer:</strong> {g.quickAnswer}
          </p>
          <Figure image={g.hero} priority />
        </header>

        {g.sections.map((s, i) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="mt-12 scroll-mt-24">
            <h2 id={`${s.id}-h`} className="font-display text-3xl">
              {s.heading}
            </h2>
            {s.blocks.map((b, n) => (
              <Block key={n} block={b} />
            ))}
            {i % 2 === 1 && i < g.sections.length - 1 && <AdBreak />}
          </section>
        ))}

        <AdBreak />

        <section aria-labelledby="faq-heading" className="mt-12">
          <h2 id="faq-heading" className="font-display text-3xl">
            {g.faqHeading}
          </h2>
          <FaqGrid items={g.faq} className="mt-6" />
        </section>
      </article>
      <RelatedLinks current={g.related} />
    </>
  );
}
