import type { Metadata } from "next";
import { AdRails } from "@/components/AdRails";
import { Fragment } from "react";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { RelatedLinks } from "@/components/RelatedLinks";
import { SourceList, SpoilerNotice } from "@/components/SourceList";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import {
  chapters,
  missionTotals,
  guideSources,
  guideDataChecked,
  guideDataCheckedLabel,
} from "@/lib/guide-data";
import { AdBreak } from "@/components/AdUnit";

// Spoiler-free on purpose: this text appears in search snippets.
export const metadata: Metadata = pageMetadata({
  title: "GTA 6 Missions and Chapters Guide",
  description:
    "How Grand Theft Auto VI's story is structured: a prologue and five chapters, how many missions each has, and where the guides disagree. Mission names are hidden until you choose to reveal them.",
  path: "/missions",
});

export default function MissionsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Missions", path: "/missions" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "GTA 6 Missions and Chapters Guide",
          dateModified: guideDataChecked,
        }}
      />
      <div className="relative mx-auto max-w-5xl px-4 py-12 sm:px-5 sm:py-16">
        <AdRails />
        <header>
          <p className="text-sm uppercase tracking-wider text-teal">GTA VI Guide</p>
          <h1 className="mt-2 font-display text-4xl sm:text-6xl">
            <span className="gradient-text">Missions &amp; Chapters</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Grand Theft Auto VI&rsquo;s story is split into a prologue and five
            chapters. This guide lists each chapter, roughly how many main
            missions it holds and the order they come in, last checked{" "}
            {guideDataCheckedLabel}.
          </p>
          <SpoilerNotice>
            Rockstar asked players not to share spoilers openly. Chapter titles
            and mission names sit inside click-to-reveal sections below, and we
            keep plot details to a minimum even there.
          </SpoilerNotice>
        </header>

        <section aria-labelledby="count-heading" className="mt-10 max-w-3xl">
          <h2 id="count-heading" className="font-display text-2xl sm:text-3xl">
            How many missions are there?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
            It depends who is counting. The main story runs {missionTotals.stated}{" "}
            missions. {missionTotals.note}
          </p>
        </section>

        <section aria-labelledby="chapters-heading" className="mt-12">
          <h2 id="chapters-heading" className="font-display text-2xl sm:text-3xl">
            Chapter by chapter
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted">
            The prologue has Lucia in prison and a counselling session, with a
            flashback to a robbery, and is counted inside Chapter 1 by some guides.
          </p>
          <div className="mt-6 space-y-4">
            {chapters.map((c, i) => (

              <Fragment key={c.number}>
                {i > 0 && i % 3 === 0 && <AdBreak />}              <details
                  key={c.number}
                  className="group border border-line bg-surface"
                >
                  <summary className="flex cursor-pointer flex-wrap items-baseline justify-between gap-x-4 gap-y-1 p-4 sm:p-6">
                    <span className="font-display text-xl sm:text-2xl">
                      Chapter {c.number}
                      <span className="text-muted"> &middot; reveal title</span>
                    </span>
                    <span className="text-sm text-muted">{c.count} missions</span>
                  </summary>
                  <div className="border-t border-line p-4 sm:p-6">
                    <h3 className="font-display text-xl text-foreground sm:text-2xl">
                      {c.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted">{c.setting}</p>
                    <p className="mt-2 text-sm text-muted">{c.countNote}</p>
                    <ol className="mt-5 grid list-decimal gap-x-8 gap-y-1.5 pl-6 text-sm text-secondary sm:grid-cols-2 lg:grid-cols-3">
                      {c.missions.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ol>
                    {c.optional.length > 0 && (
                      <>
                        <h4 className="mt-6 text-xs uppercase tracking-wider text-teal">
                          Optional or missable
                        </h4>
                        <ul className="mt-2 flex flex-wrap gap-2">
                          {c.optional.map((m) => (
                            <li
                              key={m}
                              className="border border-line px-3 py-1.5 text-sm text-secondary"
                            >
                              {m}
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                    {c.spoilers.length > 0 && (
                      <details className="mt-6 border border-line bg-background p-4">
                        <summary className="cursor-pointer text-sm font-semibold text-pink">
                          Show plot-sensitive notes
                        </summary>
                        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
                          {c.spoilers.map((s) => (
                            <li key={s}>{s}</li>
                          ))}
                        </ul>
                      </details>
                    )}
                  </div>
                </details>
              </Fragment>
            ))}
          </div>
        </section>

        <section className="mt-12 max-w-3xl text-base leading-relaxed text-muted">
          <h2 className="font-display text-2xl text-foreground sm:text-3xl">
            Where this list is shaky
          </h2>
          <p className="mt-3">
            Order and names differ between guides: a couple of missions are swapped
            in sequence, and one mission appears under two titles. We follow the
            longer lists and never include a name only one guide prints. For the
            vehicles you will drive and the secrets you can find, see our{" "}
            <Link href="/vehicles" className="font-semibold text-pink hover:underline">
              vehicle guide
            </Link>{" "}
            and{" "}
            <Link href="/easter-eggs" className="font-semibold text-pink hover:underline">
              easter egg guide
            </Link>
            .
          </p>
        </section>

        <SourceList sources={guideSources.missions} />
      </div>
      <RelatedLinks current="missions" className="mx-auto max-w-5xl px-4 sm:px-5" />
    </>
  );
}
