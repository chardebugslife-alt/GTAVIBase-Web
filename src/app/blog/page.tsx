import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { RelatedLinks } from "@/components/RelatedLinks";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { readingTime } from "@/lib/text";
import { absoluteUrl } from "@/lib/site";
import {
  sortedBlogPosts,
  blogCategories,
  blogPlainText,
  blogAuthor,
  type BlogCategory,
} from "@/lib/blog";

export const metadata: Metadata = pageMetadata({
  title: "GTA 6 Blog: Map Guide, Previews and Launch Prep",
  description:
    "Long-form GTA 6 guides and analysis: a region-by-region Leonida map guide, every Launch Gallery screenshot broken down, what the previews revealed, and launch prep.",
  path: "/blog",
});

const SHELL = "mx-auto max-w-[1120px] px-5 sm:px-7";

const order: BlogCategory[] = ["guides", "analysis", "launch"];

function blogJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "GTA VI Base Blog",
    url: absoluteUrl("/blog"),
    author: { "@type": "Person", name: blogAuthor.name, url: blogAuthor.url },
    blogPost: sortedBlogPosts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: absoluteUrl(`/blog/${p.slug}`),
      datePublished: p.date,
    })),
  };
}

export default function BlogPage() {
  const groups = order
    .map((cat) => ({
      cat,
      posts: sortedBlogPosts.filter((p) => p.category === cat),
    }))
    .filter((g) => g.posts.length > 0);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <JsonLd data={blogJsonLd()} />

      <div className={SHELL}>
        <header className="max-w-[760px] pt-16 sm:pt-21">
          <p className="eyebrow text-muted">Blog</p>
          <h1 className="mt-6 text-[clamp(38px,5.2vw,60px)] font-semibold leading-[1.05] tracking-[-0.035em]">
            Guides, breakdowns and launch prep
          </h1>
          <p className="serif mt-6 max-w-[60ch] text-xl leading-[1.65] text-secondary">
            The written versions of the{" "}
            <a
              href={blogAuthor.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-deep underline underline-offset-4"
            >
              {blogAuthor.name}
            </a>{" "}
            videos, expanded and sourced. They mix Rockstar&apos;s own material
            with interviews Rockstar staff gave to the press, and label every
            guess as a guess. For Rockstar-only facts, see the{" "}
            <Link
              href="/news"
              className="text-accent-deep underline underline-offset-4"
            >
              News section
            </Link>
            .
          </p>
        </header>

        <div className="mt-16">
          {groups.map(({ cat, posts }) => (
            <section key={cat} id={cat} className="mb-16 scroll-mt-24">
              <div className="rule-top">
                <h2 className="eyebrow">{blogCategories[cat].label}</h2>
                <p className="serif mt-3.5 max-w-[70ch] text-[17px] leading-[1.55] text-muted">
                  {blogCategories[cat].blurb}
                </p>
              </div>
              <ul>
                {posts.map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="grid gap-3 border-b border-line py-7 transition-colors hover:bg-surface"
                    >
                      <time
                        dateTime={post.date}
                        className="text-xs uppercase leading-none tracking-[0.14em] text-muted"
                      >
                        {post.dateLabel}
                      </time>
                      <span className="max-w-[40ch] text-[27px] font-semibold leading-[1.22] tracking-[-0.03em]">
                        {post.title}
                      </span>
                      <span className="serif max-w-[70ch] text-lg leading-[1.6] text-tertiary">
                        {post.summary}
                      </span>
                      <span className="text-[13px] leading-none text-faint">
                        {readingTime(blogPlainText(post))}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
      <RelatedLinks current="blog" className={SHELL} />
    </>
  );
}
