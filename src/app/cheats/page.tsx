import type { Metadata } from "next";
import { AdRails } from "@/components/AdRails";
import { Fragment } from "react";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { FaqGrid } from "@/components/FaqGrid";
import { RelatedLinks } from "@/components/RelatedLinks";
import { pageMetadata, breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo";
import { absoluteUrl, editorial } from "@/lib/site";
import {
  cheatGroups,
  cheatsFaq,
  cheatsHowTo,
  cheatsPlatforms,
  cheatsIntro,
  cheatsUpdated,
  cheatsUpdatedLabel,
  cheatsWarnings,
  cheatCount,
} from "@/lib/cheats";
import { AdBreak } from "@/components/AdUnit";

export const metadata: Metadata = pageMetadata({
  title: "GTA 6 Cheat Codes: Every Cheat for PS5 & Xbox Series X|S",
  description: `All ${cheatCount} GTA 6 cheat codes with D-Pad inputs, effects and unlock requirements: money, ammo, vehicle spawns, weather and screen filters. How to enter cheats on PS5 and Xbox Series X|S.`,
  path: "/cheats",
});

function cheatsJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "GTA 6 Cheat Codes: Every Cheat for PS5 and Xbox Series X|S",
    description: `Every one of the ${cheatCount} Grand Theft Auto VI cheats with codes, effects and unlock requirements.`,
    url: absoluteUrl("/cheats"),
    mainEntityOfPage: absoluteUrl("/cheats"),
    dateModified: cheatsUpdated,
    datePublished: cheatsUpdated,
    about: { "@type": "VideoGame", name: "Grand Theft Auto VI" },
    author: { "@type": "Organization", name: editorial.author },
    publisher: { "@type": "Organization", name: "GTA VI Base", url: absoluteUrl("/") },
    hasPart: {
      "@type": "HowTo",
      name: "How to enter cheats in GTA 6",
      step: cheatsHowTo.map((text, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        text,
      })),
    },
  };
}

export default function CheatsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: "Cheat codes", path: "/cheats" },
        ])}
      />
      <JsonLd data={cheatsJsonLd()} />
      <JsonLd data={faqPageJsonLd(cheatsFaq)} />

      <article className="relative mx-auto max-w-4xl px-5 py-16">
        <AdRails />
        <nav className="text-sm text-muted">
          <Link href="/guides" className="hover:underline">
            Guides
          </Link>{" "}
          / <span className="text-foreground">Cheat codes</span>
        </nav>
        <header className="mt-3">
          <p className="text-sm uppercase tracking-wider text-teal">GTA VI Guide</p>
          <h1 className="mt-2 font-display text-5xl sm:text-6xl">
            <span className="gradient-text">GTA 6 Cheat Codes</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            {cheatsIntro}
          </p>
          <p className="mt-3 text-sm text-muted">
            Updated {cheatsUpdatedLabel} &middot; {editorial.author}
          </p>
        </header>

        <section aria-labelledby="how-h" className="mt-10 max-w-3xl">
          <h2 id="how-h" className="font-display text-3xl">
            How to enter cheats
          </h2>
          <ol className="mt-4 list-decimal space-y-1.5 pl-6 leading-relaxed text-muted">
            {cheatsHowTo.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {cheatsPlatforms.map((p) => (
              <div key={p.platform} className="border border-line bg-surface p-5">
                <h3 className="font-semibold text-foreground">{p.platform}</h3>
                <p className="mt-1 text-sm text-muted">
                  Shoulder buttons: {p.shoulders}
                </p>
                <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm leading-relaxed text-muted">
                  {p.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <h3 className="mt-6 font-semibold text-foreground">Before you start</h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-6 leading-relaxed text-muted">
            {cheatsWarnings.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </section>

        <nav aria-label="Cheat categories" className="mt-10 flex flex-wrap gap-2 text-sm">
          {cheatGroups.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="border border-line bg-surface px-3 py-1.5 text-pink hover:underline"
            >
              {g.label} ({g.cheats.length})
            </a>
          ))}
        </nav>

        {cheatGroups.map((g, i) => (

          <Fragment key={g.id}>
            {i > 0 && i % 2 === 0 && <AdBreak />}          <section
              key={g.id}
              id={g.id}
              aria-labelledby={`${g.id}-h`}
              className="mt-14 scroll-mt-24"
            >
              <h2 id={`${g.id}-h`} className="font-display text-3xl">
                GTA 6 {g.label.toLowerCase()}
              </h2>
              <p className="mt-2 text-muted">{g.blurb}</p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full border border-line text-left text-sm">
                  <thead className="bg-surface text-foreground">
                    <tr>
                      <th className="p-3 font-semibold">Cheat</th>
                      <th className="p-3 font-semibold">Effect</th>
                      <th className="p-3 font-semibold">Unlock</th>
                      <th className="p-3 font-semibold">D-Pad code (PS5 &amp; Xbox)</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted">
                    {g.cheats.map((c) => (
                      <tr key={c.name} className="border-t border-line align-top">
                        <th scope="row" className="p-3 font-semibold text-foreground">
                          {c.name}
                        </th>
                        <td className="p-3">{c.effect}</td>
                        <td className="p-3">{c.unlock}</td>
                        <td className="whitespace-nowrap p-3 font-mono text-foreground">
                          {c.code}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </Fragment>
        ))}

        <section aria-labelledby="faq-h" className="mt-16">
          <h2 id="faq-h" className="font-display text-3xl">
            GTA 6 cheats FAQ
          </h2>
          <FaqGrid items={cheatsFaq} className="mt-6" />
        </section>
      </article>
      <RelatedLinks current="cheats" />
    </>
  );
}
