import type { Metadata } from "next";
import { AdRails } from "@/components/AdRails";
import { Fragment } from "react";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { RelatedLinks } from "@/components/RelatedLinks";
import { SourceList, SpoilerNotice } from "@/components/SourceList";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import {
  easterEggs,
  guideSources,
  guideDataChecked,
  guideDataCheckedLabel,
} from "@/lib/guide-data";
import { AdBreak } from "@/components/AdUnit";
import { adUnitsEnabled } from "@/lib/ads";

export const metadata: Metadata = pageMetadata({
  title: "GTA 6 Easter Eggs and Secrets",
  description:
    "Easter eggs and secrets players have found in Grand Theft Auto VI, with where to look and how to trigger them. Only finds reported by multiple outlets are listed.",
  path: "/easter-eggs",
});

export default function EasterEggsPage() {
  const open = easterEggs.filter((e) => !e.spoiler);
  const hidden = easterEggs.filter((e) => e.spoiler);
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Easter Eggs", path: "/easter-eggs" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "GTA 6 Easter Eggs and Secrets",
          dateModified: guideDataChecked,
        }}
      />
      <div className="relative mx-auto max-w-5xl px-4 py-12 sm:px-5 sm:py-16">
        <AdRails />
        <header>
          <p className="text-sm uppercase tracking-wider text-teal">GTA VI Guide</p>
          <h1 className="mt-2 font-display text-4xl sm:text-6xl">
            <span className="gradient-text">Easter Eggs &amp; Secrets</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Players have been combing Leonida since launch. This is the list of
            finds that more than one outlet has reported, with where to look and
            what to do. Rockstar has confirmed none of them. We checked the list
            against published reports on {guideDataCheckedLabel} and have not
            tried every find in the game ourselves, so locations can be off.
          </p>
          <SpoilerNotice>
            Most entries are standalone jokes. Anything tied to the story sits in
            a separate reveal at the bottom of the list.
          </SpoilerNotice>
        </header>

        <section aria-labelledby="found-heading" className="mt-12">
          <h2 id="found-heading" className="font-display text-2xl sm:text-3xl">
            Reported by multiple sources
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {open.map((e, i) => (

              <Fragment key={e.slug}>
                {i > 0 && i % 4 === 0 && adUnitsEnabled && <li className="hidden sm:col-span-2 md:block"><AdBreak /></li>}
                <li key={e.slug} id={e.slug} className="flex flex-col border border-line bg-surface pb-4 sm:pb-5">
                  <div className="px-4 pt-4 sm:px-5">
                  <p className="text-xs uppercase tracking-wider text-muted">Area: {e.imagePlace}</p>
                  <h3 className="mt-1 font-display text-xl text-foreground">{e.name}</h3>
                  <p className="mt-1 text-xs uppercase tracking-wider text-teal">
                    Nod to: {e.references}
                  </p>
                  <dl className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
                    <div>
                      <dt className="inline font-semibold text-foreground">Where: </dt>
                      <dd className="inline">{e.where}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-foreground">How: </dt>
                      <dd className="inline">{e.how}</dd>
                    </div>
                  </dl>
                  {e.guide && (
                    <p className="mt-3 text-sm">
                      <Link href={e.guide} className="font-semibold text-pink hover:underline">
                        Full guide: {e.name}
                      </Link>
                    </p>
                  )}
                  <p className="mt-3 text-xs text-muted">
                    Reported by {e.sources} of the sources we checked.
                  </p>
                  </div>
                </li>
              </Fragment>
            ))}
          </ul>

          {hidden.map((e) => (
            <details key={e.slug} id={e.slug} className="mt-6 border border-line bg-surface p-4 sm:p-5">
              <summary className="cursor-pointer font-semibold text-pink">
                Show story-linked secret
              </summary>
              <p className="mt-3 text-xs uppercase tracking-wider text-muted">Area: {e.imagePlace}</p>
              <h3 className="mt-1 font-display text-xl text-foreground">{e.name}</h3>
              <p className="mt-1 text-xs uppercase tracking-wider text-teal">
                Nod to: {e.references}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                <strong className="text-foreground">Where: </strong>
                {e.where}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                <strong className="text-foreground">How: </strong>
                {e.how}
              </p>
            </details>
          ))}
        </section>

        <section className="mt-12 max-w-3xl">
          <p className="text-base leading-relaxed text-muted">
            Looking for the story structure or the cars? See{" "}
            <Link href="/missions" className="font-semibold text-pink hover:underline">
              missions and chapters
            </Link>{" "}
            and{" "}
            <Link href="/vehicles" className="font-semibold text-pink hover:underline">
              vehicles
            </Link>
            . We list only finds that more than one community or press outlet has
            reported; single-source rumours are left out.
          </p>
        </section>

        <SourceList sources={guideSources.eggs} />
      </div>
      <RelatedLinks current="easterEggs" className="mx-auto max-w-5xl px-4 sm:px-5" />
    </>
  );
}
