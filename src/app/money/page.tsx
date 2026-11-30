import type { Metadata } from "next";
import { AdRails } from "@/components/AdRails";
import { Fragment } from "react";
import Link from "next/link";
import { Analysis } from "@/components/Analysis";
import Image from "next/image";
import { JsonLd } from "@/components/JsonLd";
import { RelatedLinks } from "@/components/RelatedLinks";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { absoluteUrl, editorial } from "@/lib/site";
import {
  moneyMethods,
  moneyIntro,
  moneyUpdated,
  moneyUpdatedLabel,
} from "@/lib/money";
import { AdBreak } from "@/components/AdUnit";

const moneyKeywords = [
  "best money method gta 6",
  "best money method gta6",
  "best money method GTA VI",
  "best way to make money gta 6",
  "quickest way to make money gta 6",
  "quickest way to make money gta6",
  "fastest way to make money gta 6",
  "fastest money method gta 6",
  "easiest way to make money gta 6",
  "gta 6 money method",
  "gta 6 money glitch",
  "gta 6 infinite money",
  "gta 6 infinite money glitch",
  "gta 6 duplication glitch",
  "gta 6 money farm",
  "gta 6 unlimited money",
  "gta 6 how to get rich fast",
  "gta 6 make money fast",
  "gta 6 van duplication",
  "gta vi money method",
];

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Best Money Method in GTA 6 (2026/2027): Quickest Way to Make Money",
    description:
      "Double your cash fast: the best money method in GTA 6, step by step with screenshots. The quickest way to make money in GTA6, from the warehouse near Hamlet.",
    path: "/money",
    image: "/images/money-van-duplication-step-6.webp",
  }),
  keywords: moneyKeywords,
};

function moneyJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Money Method in GTA 6: Quickest Way to Make Money",
    alternativeHeadline: "GTA 6 Money Method: Van Duplication",
    keywords: moneyKeywords.join(", "),
    description:
      "A Grand Theft Auto VI money method that uses looting vans and respawning contents.",
    url: absoluteUrl("/money"),
    mainEntityOfPage: absoluteUrl("/money"),
    dateModified: moneyUpdated,
    datePublished: moneyUpdated,
    about: { "@type": "VideoGame", name: "Grand Theft Auto VI" },
    author: { "@type": "Organization", name: editorial.author },
    publisher: { "@type": "Organization", name: "GTA VI Base", url: absoluteUrl("/") },
    hasPart: moneyMethods.map((m) => ({
      "@type": "HowTo",
      name: m.heading,
      description: m.summary,
      step: m.steps.map((text, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        text,
      })),
    })),
  };
}

export default function MoneyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: "Money methods", path: "/money" },
        ])}
      />
      <JsonLd data={moneyJsonLd()} />

      <article className="relative mx-auto max-w-4xl px-5 py-16">
        <AdRails />
        <nav className="text-sm text-muted">
          <Link href="/guides" className="hover:underline">
            Guides
          </Link>{" "}
          / <span className="text-foreground">Money methods</span>
        </nav>
        <header className="mt-3">
          <h1 className="font-display text-5xl sm:text-6xl">
            <span className="gradient-text">GTA 6 Money Method</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            {moneyIntro}
          </p>
          <p className="mt-3 text-sm text-muted">
            Updated {moneyUpdatedLabel} &middot; {editorial.author}
          </p>
        </header>

        {moneyMethods.map((m, i) => (
          <Fragment key={m.id}>
            <section
              key={m.id}
              id={m.id}
              aria-labelledby={`${m.id}-h`}
              className="mt-14 scroll-mt-24"
            >
              <h2 id={`${m.id}-h`} className="font-display text-3xl">
                {m.heading}
              </h2>
              <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">
                {m.summary}
              </p>
              <h3 className="mt-6 font-semibold text-foreground">Steps</h3>
              <ol className="mt-2 max-w-3xl list-decimal space-y-1.5 pl-6 leading-relaxed text-muted">
                {m.steps.map((s, i) => {
                  const img = m.stepImages?.[i];
                  return (
                    <li key={s}>
                      {s}
                      {img && (
                        <Image
                          src={img.src}
                          alt={img.alt}
                          width={2000}
                          height={1133}
                          sizes="(min-width: 768px) 768px, 100vw"
                          className="mt-3 h-auto w-full rounded-xl border border-white/10"
                        />
                      )}
                      {(i === 2 || i === 5) && <AdBreak className="list-none" />}
                    </li>
                  );
                })}
              </ol>
            </section>
          </Fragment>
        ))}
        <Analysis heading="Will the duplication method survive? What players are reporting">
          <p>
            The question on everyone&rsquo;s mind after update 1.003.000 was
            whether Rockstar had closed the stash-bag duplication and the Hamlet
            warehouse loot respawn. Testing reported on the day of the update
            says the bag duplication still works, and the official patch notes
            mention neither exploit. That is useful but narrow: it tells us the
            update did not target them, not that they are safe.
          </p>
          <p>
            Our read is that the window is short. Rockstar appears to be
            shipping updates about once a week, and a method that doubles cash
            every few seconds is exactly the kind of thing a later fix removes
            quietly. The sensible approach is to treat it as a one-time boost.
            Take the money early, spend it on things you will keep, and do not
            build a route around the method surviving the next update. Cash
            that arrives this fast also loses its value quickly in a story
            game with a limited number of things worth buying, so prioritise
            what unlocks options over collecting for its own sake.
          </p>
          <p>
            One caution from the same reports: a separate duplication bug on the
            catering truck mission is not this method, and Rockstar&rsquo;s
            advice for it is simply to relaunch the game after installing the
            update. Do not mix the two up when something looks wrong.
          </p>
        </Analysis>

      </article>
      <RelatedLinks current="money" />
    </>
  );
}
