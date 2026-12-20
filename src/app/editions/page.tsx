import type { Metadata } from "next";
import { AdRails } from "@/components/AdRails";
import { Fragment } from "react";
import Link from "next/link";
import { Analysis } from "@/components/Analysis";
import { JsonLd } from "@/components/JsonLd";
import { FaqGrid } from "@/components/FaqGrid";
import { RelatedLinks } from "@/components/RelatedLinks";
import { AdInArticle } from "@/components/AdUnit";
import {
  pageMetadata,
  breadcrumbJsonLd,
  editionsJsonLd,
  faqPageJsonLd,
} from "@/lib/seo";
import { editions, editionsInfo, editionFaqs } from "@/lib/data";
import { gameFacts } from "@/lib/site";
import { AdBreak } from "@/components/AdUnit";

export const metadata: Metadata = pageMetadata({
  title: "GTA 6 Price: Standard $79.99, Ultimate $99.99",
  description:
    "How much is GTA VI and what editions are there? The Standard Edition is $79.99 and the Ultimate Edition is $99.99. Compare what each digital edition includes, pre-order bonuses and platforms.",
  path: "/editions",
});

export default function EditionsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Editions & Price", path: "/editions" },
        ])}
      />
      <JsonLd data={editionsJsonLd()} />
      <JsonLd data={faqPageJsonLd(editionFaqs)} />

      <article className="relative mx-auto max-w-4xl px-5 py-16">
        <AdRails />
        <header>
          <p className="text-sm uppercase tracking-wider text-teal">
            GTA VI Guide
          </p>
          <h1 className="mt-2 font-display text-5xl sm:text-6xl">
            Editions &amp; <span className="gradient-text">Price</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Grand Theft Auto VI comes in two editions. The{" "}
            <strong className="text-foreground">Standard Edition</strong> is{" "}
            <strong className="text-foreground">$79.99</strong> and the{" "}
            <strong className="text-foreground">Ultimate Edition</strong> is{" "}
            <strong className="text-foreground">$99.99</strong>. Here is how they
            compare, what each includes, and the pre-order details Rockstar has
            confirmed.
          </p>
        </header>

        {/* Pricing overview */}
        <section aria-labelledby="pricing-heading" className="mt-12">
          <h2 id="pricing-heading" className="font-display text-3xl">
            Pricing
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {editions.map((e) => (
              <div
                key={e.slug}
                className="flex items-baseline justify-between border border-line bg-surface p-6"
              >
                <span className="font-display text-xl text-foreground">
                  {e.name}
                </span>
                <span className="font-display text-3xl gradient-text">
                  {e.price}
                </span>
              </div>
            ))}
          </div>
          <dl className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="border border-line bg-surface p-5">
              <dt className="text-xs uppercase tracking-wider text-teal">
                Pre-orders opened
              </dt>
              <dd className="mt-1 text-lg text-foreground">
                {editionsInfo.preOrderLabel}
              </dd>
            </div>
            <div className="border border-line bg-surface p-5">
              <dt className="text-xs uppercase tracking-wider text-teal">
                Pre-load began
              </dt>
              <dd className="mt-1 text-lg text-foreground">
                {editionsInfo.preloadLabel}
              </dd>
            </div>
            <div className="border border-line bg-surface p-5">
              <dt className="text-xs uppercase tracking-wider text-teal">
                Release date
              </dt>
              <dd className="mt-1 text-lg text-foreground">
                {gameFacts.releaseDateLabel}
              </dd>
            </div>
          </dl>
          <p className="mt-4 border border-line bg-accent-wash p-5 text-sm leading-relaxed text-muted">
            <strong className="text-foreground">Pre-order bonus:</strong> the{" "}
            {editionsInfo.preOrderBonus} was included with orders placed through
            launch day, and Rockstar called November 19 the last day to get it
            with a free month of GTA+.
          </p>
          <p className="mt-3 text-sm text-muted">{editionsInfo.currencyNote}</p>
        </section>

        <AdInArticle className="mt-10" />

        {/* Variants / digital editions */}
        <section aria-labelledby="variants-heading" className="mt-12">
          <h2 id="variants-heading" className="font-display text-3xl">
            The digital editions
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Both editions are available to buy digitally from the PlayStation
            Store, Xbox and the Rockstar Store. The Standard Edition also comes
            as a boxed copy containing a download code (no disc); the Ultimate
            Edition is digital only.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {editions.map((e) => (
              <div
                key={e.slug}
                className={`flex flex-col border p-6 ${
                  e.featured
                    ? "border-accent bg-accent-wash"
                    : "border-line bg-surface"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-2xl text-foreground">
                    {e.name}
                  </h3>
                  {e.featured && (
                    <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
                      Most content
                    </span>
                  )}
                </div>
                <p className="mt-1 font-display text-3xl gradient-text">
                  {e.price}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {e.tagline}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {e.digital && (
                    <span className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                      Digital
                    </span>
                  )}
                  {e.physical && (
                    <span className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                      Physical (download code)
                    </span>
                  )}
                </div>

                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted">
                  {e.includes.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span aria-hidden className="mt-0.5 text-teal">
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-6 text-sm text-muted">
            Available on {gameFacts.platforms.join(", ")}. No PC version has been
            announced for launch.
          </p>
        </section>

        <section aria-labelledby="collectors-heading" id="collectors-edition" className="mt-12 scroll-mt-24">
          <h2 id="collectors-heading" className="font-display text-3xl">
            What about the collector&rsquo;s edition?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            The $399.99 collector&rsquo;s box, The Goodtime State, is
            merchandise and does not include the game. You would still need one
            of the two editions above. Our{" "}
            <Link
              href="/collectors-edition"
              className="font-semibold text-pink hover:underline"
            >
              collector&rsquo;s edition and controller guide
            </Link>{" "}
            lists all 11 items, along with the two limited edition PS5
            controllers.
          </p>
        </section>

        <Analysis heading="Who the $20 Ultimate Edition upgrade is for">
          <p>
            The Ultimate Edition costs $20 more than Standard and, by Rockstar&rsquo;s
            own list, adds three premium vehicles, personalised weapons,
            exclusive apparel and tattoos, two Ultimate-only businesses and a
            month of GTA+. Almost all of it is cosmetic or convenience content,
            and none of it changes the story. If you play to finish the
            campaign and do not care about extra cars and clothing, Standard is
            the complete game.
          </p>
          <p>
            Two details tip the decision. The Ultimate Edition is digital only,
            so anyone who wants a box on the shelf is choosing Standard, and that
            box holds a download code and no disc. And
            because the month of GTA+ comes with any digital purchase around
            launch, it is not a reason on its own to pay the difference. The
            upgrade makes sense for players who already know they will spend
            their time customising characters and cars.
          </p>
        </Analysis>

        {/* FAQ — targets edition/pricing questions for search & answer engines */}
        <AdBreak />

        <section aria-labelledby="editions-faq" className="mt-16">
          <h2 id="editions-faq" className="font-display text-3xl">
            Editions &amp; pricing FAQ
          </h2>
          <FaqGrid items={editionFaqs} className="mt-6" />
        </section>

        {/* Related internal links */}
        <section aria-labelledby="related" className="mt-12">
          <h2
            id="related"
            className="font-display text-sm uppercase tracking-wider text-teal"
          >
            Related guides
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            Read more on{" "}
            <Link href="/faq" className="font-semibold text-pink hover:underline">
              the GTA VI FAQ
            </Link>
            , keep up with the{" "}
            <Link
              href="/news"
              className="font-semibold text-pink hover:underline"
            >
              latest GTA VI news
            </Link>
            , or check the{" "}
            <Link
              href="/platforms"
              className="font-semibold text-pink hover:underline"
            >
              platforms &amp; editions overview
            </Link>
            .
          </p>
        </section>
      </article>
      <RelatedLinks current="editions" />
    </>
  );
}
