import type { Metadata } from "next";
import { AdRails } from "@/components/AdRails";
import { Fragment } from "react";
import Link from "@/components/SiteLink";
import { Analysis } from "@/components/Analysis";
import { SiteImage } from "@/components/SiteImage";
import { JsonLd } from "@/components/JsonLd";
import { RelatedLinks } from "@/components/RelatedLinks";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { absoluteUrl, editorial } from "@/lib/site";
import {
  moneyMethods,
  moneyIntro,
  moneyUpdated,
  moneyUpdatedLabel,
  moneyPatchedNote,
  moneyFaq,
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
    title: "GTA 6 Money Method Patched: What Changed",
    description:
      "The GTA 6 van duplication money method is patched. See what Rockstar's latest update changed, how the Hamlet method worked, and what to do now.",
    path: "/money",
    image: "/images/money-van-duplication-step-6.webp",
  }),
  keywords: moneyKeywords,
};

function moneyJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "GTA 6 Money Method Patched: What Changed",
    alternativeHeadline: "GTA 6 Money Method: Van Duplication",
    keywords: moneyKeywords.join(", "),
    description:
      "The Grand Theft Auto VI van duplication money method, now patched by Rockstar's latest update.",
    url: absoluteUrl("/money"),
    mainEntityOfPage: absoluteUrl("/money"),
    dateModified: moneyUpdated,
    datePublished: moneyUpdated,
    about: { "@type": "VideoGame", name: "Grand Theft Auto VI" },
    author: { "@type": "Organization", name: editorial.author },
    publisher: { "@type": "Organization", name: "GTA VI Base", url: absoluteUrl("/") },
  };
}

function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: moneyFaq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export default function MoneyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "How-to", path: "/how-to" },
          { name: "Money methods", path: "/money" },
        ])}
      />
      <JsonLd data={moneyJsonLd()} />
      <JsonLd data={faqJsonLd()} />

      <article className="relative mx-auto max-w-4xl px-5 py-16">
        <AdRails />
        <nav className="text-sm text-muted">
          <Link href="/how-to" className="hover:underline">
            How-to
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
          <p className="mt-5 max-w-2xl rounded-xl border border-white/10 p-4 font-semibold leading-relaxed text-foreground">
            {moneyPatchedNote}
          </p>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted">
            Looking for something that still pays?{" "}
            <Link href="/how-to/rob-bank-vaults" className="text-accent-deep underline underline-offset-4">
              Robbing bank vaults
            </Link>{" "}
            brings in $65,000 to $205,000 a time once you are near the end of
            Chapter 4.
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
                        <SiteImage
                          src={img.src}
                          alt={img.alt}
                          width={2000}
                          height={1133}
                          sizes="(min-width: 808px) 768px, calc(100vw - 40px)"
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
        <Analysis heading="What happened to the duplication method">
          <p>
            Early reports after update 1.003.000 said the bag duplication still
            worked, and the official notes mentioned neither exploit. Rockstar&rsquo;s
            latest update has since stopped it. That fits the pattern we flagged
            at the time: updates were arriving about weekly, and a method that
            doubles cash every few seconds is exactly what a later fix removes.
          </p>
          <p>
            If you still see a video or guide showing it working, it was
            recorded before the patch. Do not buy items or plan a run around it.
            We have not verified a replacement method, and Rockstar has not
            published one, so we are not listing one. When a new method is
            confirmed, it will be added here with a date.
          </p>
          <p>
            A separate duplication bug on the catering truck mission is a
            different issue, and Rockstar&rsquo;s advice for it is simply to
            relaunch the game after installing the update.
          </p>
        </Analysis>

        <section className="mt-14" aria-labelledby="money-faq-h">
          <h2 id="money-faq-h" className="font-display text-3xl">
            Money method FAQ
          </h2>
          <dl className="mt-4 max-w-3xl space-y-5">
            {moneyFaq.map((f) => (
              <div key={f.question}>
                <dt className="font-semibold text-foreground">{f.question}</dt>
                <dd className="mt-1 leading-relaxed text-muted">{f.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

      </article>
      <RelatedLinks current="money" />
    </>
  );
}
