import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { RelatedLinks } from "@/components/RelatedLinks";
import { pageMetadata, breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo";
import { absoluteUrl, editorial } from "@/lib/site";
import {
  moneyMethods,
  moneyFaq,
  moneyIntro,
  moneyUpdated,
  moneyUpdatedLabel,
  moneySource,
} from "@/lib/money";

export const metadata: Metadata = pageMetadata({
  title: "GTA 6 Money Methods: Van Duplication, Apartment & Fence",
  description:
    "Three GTA 6 money methods from Chapter 2: van duplication near Hamlet (nearly $11,000 every 20 seconds), vans at your apartment, and the Scooter Bros fence method at Port Gellhorn. Steps and timestamps.",
  path: "/money",
});

function moneyJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "GTA 6 Money Methods: Van Duplication, Apartment and Fence",
    description:
      "Three Grand Theft Auto VI money methods that use looting vans and respawning contents.",
    url: absoluteUrl("/money"),
    mainEntityOfPage: absoluteUrl("/money"),
    dateModified: moneyUpdated,
    datePublished: moneyUpdated,
    about: { "@type": "VideoGame", name: "Grand Theft Auto VI" },
    author: { "@type": "Organization", name: editorial.author },
    publisher: { "@type": "Organization", name: "GTA VI Base", url: absoluteUrl("/") },
    isBasedOn: moneySource.url,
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
      <JsonLd data={faqPageJsonLd(moneyFaq)} />

      <article className="mx-auto max-w-4xl px-5 py-16">
        <nav className="text-sm text-muted">
          <Link href="/guides" className="hover:underline">
            Guides
          </Link>{" "}
          / <span className="text-foreground">Money methods</span>
        </nav>
        <header className="mt-3">
          <p className="text-sm uppercase tracking-wider text-teal">GTA VI Guide</p>
          <h1 className="mt-2 font-display text-5xl sm:text-6xl">
            <span className="gradient-text">GTA 6 Money Methods</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            {moneyIntro}
          </p>
          <p className="mt-3 text-sm text-muted">
            Updated {moneyUpdatedLabel} &middot; {editorial.author}
          </p>
        </header>

        <section aria-labelledby="summary-h" className="mt-10 max-w-3xl">
          <h2 id="summary-h" className="font-display text-3xl">
            Money methods at a glance
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border border-line text-left text-sm">
              <thead className="bg-surface text-foreground">
                <tr>
                  <th className="p-3 font-semibold">Method</th>
                  <th className="p-3 font-semibold">Where</th>
                  <th className="p-3 font-semibold">Respawn trigger</th>
                  <th className="p-3 font-semibold">Video</th>
                </tr>
              </thead>
              <tbody className="text-muted">
                <tr className="border-t border-line">
                  <td className="p-3">
                    <a href="#van-duplication" className="text-pink hover:underline">
                      Van duplication
                    </a>
                  </td>
                  <td className="p-3">Warehouse near Hamlet</td>
                  <td className="p-3">Duplication of two teddy-bear vans into four</td>
                  <td className="p-3">0:28&ndash;6:26</td>
                </tr>
                <tr className="border-t border-line">
                  <td className="p-3">
                    <a href="#apartment" className="text-pink hover:underline">
                      At your apartment
                    </a>
                  </td>
                  <td className="p-3">Apartment parking spaces</td>
                  <td className="p-3">Looping the block or switching characters</td>
                  <td className="p-3">6:27&ndash;9:13</td>
                </tr>
                <tr className="border-t border-line">
                  <td className="p-3">
                    <a href="#fence" className="text-pink hover:underline">
                      By a fence
                    </a>
                  </td>
                  <td className="p-3">Garage near a fence (Port Gellhorn)</td>
                  <td className="p-3">Vehicle reset in the Scooter Bros app</td>
                  <td className="p-3">9:14&ndash;11:05</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {moneyMethods.map((m) => (
          <section
            key={m.id}
            id={m.id}
            aria-labelledby={`${m.id}-h`}
            className="mt-14 scroll-mt-24"
          >
            <h2 id={`${m.id}-h`} className="font-display text-3xl">
              {m.heading}
            </h2>
            <p className="mt-1 text-xs uppercase tracking-wider text-teal">
              Video {m.start} &ndash; {m.end}
            </p>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">
              {m.summary}
            </p>
            <h3 className="mt-6 font-semibold text-foreground">Steps</h3>
            <ol className="mt-2 max-w-3xl list-decimal space-y-1.5 pl-6 leading-relaxed text-muted">
              {m.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <h3 className="mt-6 font-semibold text-foreground">Details</h3>
            <ul className="mt-2 max-w-3xl list-disc space-y-1.5 pl-6 leading-relaxed text-muted">
              {m.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </section>
        ))}

        <section aria-labelledby="faq-h" className="mt-16 max-w-3xl">
          <h2 id="faq-h" className="font-display text-3xl">
            GTA 6 money methods FAQ
          </h2>
          <div className="mt-6 space-y-3">
            {moneyFaq.map((f) => (
              <div key={f.question} className="border border-line bg-surface p-6">
                <h3 className="font-semibold text-foreground">{f.question}</h3>
                <p className="mt-2 leading-relaxed text-muted">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 border-t border-line pt-6">
          <h2 className="text-xs uppercase tracking-wider text-teal">Source</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Compiled from the{" "}
            <a
              href={moneySource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-pink hover:underline"
            >
              {moneySource.title}
            </a>{" "}
            by {moneySource.publisher}. Rockstar Games has not published these
            methods. Last updated {moneyUpdatedLabel}.
          </p>
        </section>
      </article>
      <RelatedLinks current="money" />
    </>
  );
}
