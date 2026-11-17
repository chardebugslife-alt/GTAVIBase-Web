import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { RelatedLinks } from "@/components/RelatedLinks";
import { Byline } from "@/components/Byline";
import { RichText } from "@/components/RichText";
import { AdInArticle } from "@/components/AdUnit";
import { pageMetadata, breadcrumbJsonLd, blogPostingJsonLd } from "@/lib/seo";
import { readingTime } from "@/lib/text";
import {
  blogPosts,
  blogCategories,
  blogAuthor,
  blogPlainText,
  headingId,
  IMAGE_CREDIT,
  type BlogBlock,
} from "@/lib/blog";

type Params = { slug: string };

/** Prerender one static page per blog post. */
export function generateStaticParams(): Params[] {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

function getPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

const SHELL = "mx-auto max-w-[1120px] px-5 sm:px-7";
const MEASURE = "mx-auto max-w-[680px]";

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return pageMetadata({
    title: post.seoTitle ?? post.title,
    description: post.summary,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.date,
  });
}

function Block({ block, first }: { block: BlogBlock; first: boolean }) {
  const gap = first ? "" : "mt-6.5";
  switch (block.type) {
    case "h2":
      return (
        <h2
          id={headingId(block.text)}
          className="mt-14 scroll-mt-24 text-[28px] font-semibold leading-[1.2] tracking-[-0.03em]"
        >
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 className="mt-9 text-[21px] font-semibold leading-[1.3] tracking-[-0.02em]">
          {block.text}
        </h3>
      );
    case "ul":
    case "ol": {
      const List = block.type === "ul" ? "ul" : "ol";
      return (
        <List
          className={`serif ${gap} grid gap-3 pl-6 text-xl leading-[1.65] text-body ${
            block.type === "ul" ? "list-disc" : "list-decimal"
          } marker:text-accent`}
        >
          {block.items.map((item) => (
            <li key={item} className="pl-1.5">
              <RichText text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "table":
      return (
        <div className={`${gap} overflow-x-auto`}>
          <table className="w-full border-collapse text-left text-[16px] leading-[1.5]">
            <thead>
              <tr className="border-b border-foreground">
                {block.head.map((h) => (
                  <th key={h} className="eyebrow-sm py-3 pr-4 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join("|")} className="border-b border-line">
                  {row.map((cell, i) => (
                    <td key={i} className="serif py-3 pr-4 text-body">
                      <RichText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "tip":
      return (
        <p className="serif mt-6.5 border-l-2 border-accent bg-accent-wash px-5 py-4 text-lg leading-[1.6] text-secondary">
          <RichText text={block.text} />
        </p>
      );
    default:
      return (
        <p className={`serif ${gap} text-xl leading-[1.7] text-body`}>
          <RichText text={block.text} />
        </p>
      );
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const category = blogCategories[post.category];
  const toc = post.body.filter((b) => b.type === "h2");
  // Put the in-article ad roughly halfway through, at a section break.
  const h2Indexes = post.body
    .map((b, i) => (b.type === "h2" ? i : -1))
    .filter((i) => i > 0);
  const adAt = h2Indexes[Math.floor(h2Indexes.length / 2)] ?? -1;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <JsonLd data={blogPostingJsonLd(post)} />

      <div className={SHELL}>
        <article className={`${MEASURE} pt-14`}>
          <nav>
            <Link
              href="/blog"
              className="text-[13px] font-medium text-muted transition-colors hover:text-accent-deep"
            >
              ← All blog posts
            </Link>
          </nav>

          <header className="mt-10">
            <div className="eyebrow-sm flex flex-wrap items-center gap-3 text-accent-deep">
              <Link href={`/blog#${post.category}`}>{category.label}</Link>
              <span aria-hidden className="dot-sep" />
              <time dateTime={post.date}>{post.dateLabel}</time>
            </div>
            <h1 className="mt-5.5 text-[clamp(34px,4.4vw,48px)] font-semibold leading-[1.12] tracking-[-0.035em]">
              {post.title}
            </h1>
            <p className="serif mt-6 text-[21px] leading-[1.6] text-tertiary">
              {post.summary}
            </p>
            <Byline
              date={post.updated ?? post.date}
              dateLabel={post.updatedLabel ?? post.dateLabel}
              updatedLabel={post.updatedLabel}
              readingTime={readingTime(blogPlainText(post))}
              author={{ name: blogAuthor.name, href: blogAuthor.url }}
              verifiedNote="Sources cited below"
            />
          </header>

          <aside className="mt-10 border-l-2 border-accent bg-accent-wash px-6 py-5.5">
            <p className="eyebrow-sm">Guide and opinion, written before launch</p>
            <p className="serif mt-3 text-base leading-[1.6] text-secondary">
              This post was first written on {post.dateLabel}, before GTA VI
              came out. It combines Rockstar&apos;s trailers, screenshots and
              site copy with interviews Rockstar staff gave to the press, and
              says plainly when something is a guess or comes from the
              community fan map. For Rockstar-only facts, see the{" "}
              <Link
                href="/news"
                className="text-accent-deep underline underline-offset-4"
              >
                News section
              </Link>
              .
            </p>
          </aside>

          <section aria-labelledby="key-points" className="rule-top mt-12">
            <h2 id="key-points" className="eyebrow">
              Key points
            </h2>
            <ol>
              {post.keyPoints.map((point, i) => (
                <li
                  key={point}
                  className="serif grid grid-cols-[20px_minmax(0,1fr)] gap-4 border-b border-line-soft py-4 text-[17px] leading-[1.55] text-body"
                >
                  <span className="font-sans text-[13px] leading-[1.8] text-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ol>
          </section>

          {toc.length >= 4 && (
            <nav aria-labelledby="toc" className="mt-10">
              <h2 id="toc" className="eyebrow text-muted">
                In this post
              </h2>
              <ul className="mt-4 grid gap-2.5 text-[15px] leading-snug">
                {toc.map((h) => (
                  <li key={h.text}>
                    <a
                      href={`#${headingId(h.text)}`}
                      className="text-secondary transition-colors hover:text-accent-deep"
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="mt-11">
            {post.body.map((block, i) => (
              <div key={i}>
                {i === adAt && <AdInArticle className="my-11" />}
                <Block block={block} first={i === 0} />
              </div>
            ))}
          </div>

          {post.videos && post.videos.length > 0 && (
            <section aria-labelledby="watch" className="rule-top mt-16">
              <h2 id="watch" className="eyebrow">
                Watch the video
              </h2>
              <ul className="mt-2">
                {post.videos.map((v) => (
                  <li key={v.title} className="border-b border-line">
                    {v.url ? (
                      <a
                        href={v.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-5 py-4.5 transition-colors hover:bg-surface"
                      >
                        <span className="serif text-[17px] leading-[1.45]">
                          {v.title}
                        </span>
                        <span className="whitespace-nowrap text-xs uppercase leading-none tracking-[0.1em] text-faint">
                          {v.length ?? "Video"} ↗
                        </span>
                      </a>
                    ) : (
                      <span className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-5 py-4.5 text-muted">
                        <span className="serif text-[17px] leading-[1.45]">
                          {v.title}
                        </span>
                        <span className="whitespace-nowrap text-xs uppercase leading-none tracking-[0.1em] text-faint">
                          Coming soon
                        </span>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {post.related && post.related.length > 0 && (
            <section aria-labelledby="related" className="rule-top mt-16">
              <h2 id="related" className="eyebrow">
                Related on GTA VI Base
              </h2>
              <ul>
                {post.related.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="flex justify-between gap-5 border-b border-line py-5 text-[19px] font-semibold leading-[1.3] tracking-[-0.02em] transition-colors hover:bg-surface"
                    >
                      <span>{link.label}</span>
                      <span aria-hidden className="text-faint">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {post.sources && post.sources.length > 0 && (
            <section aria-labelledby="sources" className="mt-14 pb-5">
              <h2 id="sources" className="eyebrow text-muted">
                Sources &amp; credits
              </h2>
              <ul className="serif mt-4 grid gap-2.5 text-base leading-[1.55] text-muted">
                {post.sources.map((s) => (
                  <li key={s.label}>
                    {s.url ? (
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="underline underline-offset-4 hover:text-accent-deep"
                      >
                        {s.label}
                      </a>
                    ) : (
                      s.label
                    )}
                  </li>
                ))}
              </ul>
              <p className="serif mt-5 text-sm leading-[1.6] text-faint">
                {IMAGE_CREDIT}
              </p>
            </section>
          )}
        </article>
      </div>
      <RelatedLinks current="blog" className={SHELL} />
    </>
  );
}
