import type { Metadata } from "next";
import { AdRails } from "@/components/AdRails";
import { Fragment } from "react";
import Link from "@/components/SiteLink";
import { JsonLd } from "@/components/JsonLd";
import { DataTable } from "@/components/DataTable";
import { FaqGrid } from "@/components/FaqGrid";
import { RelatedLinks } from "@/components/RelatedLinks";
import { pageMetadata, breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import {
  characters,
  supportingCast,
  characterFaqs,
} from "@/lib/data";
import { AdBreak } from "@/components/AdUnit";

export const metadata: Metadata = pageMetadata({
  title: "GTA 6 Characters, Cast & Voice Actors",
  description:
    "Meet the GTA 6 characters and the actors who play them: Dylan Rourke as Jason Duval, Manni L. Perez as Lucia Caminos, plus Cal, Boobie Ike, Raul and more.",
  path: "/characters",
});

/** Bump when the cast changes or the page is re-checked against Rockstar's site. */
const lastVerified = "December 20, 2026";

/** Main roles as credited in the game. */
const voiceCast = {
  head: ["Character", "Actor", "Good to know"],
  rows: [
    ["Jason Duval", "Dylan Rourke", "One of the two playable leads"],
    ["Lucia Caminos", "Manni L. Perez", "Nominated for Best Performance at The Game Awards 2026"],
    ["Cal Hampton", "Bobby Moynihan", "From Saturday Night Live"],
    ["Brian Heder", "Stephen Root", "From Office Space and Barry"],
    ["Raul Bautista", "Manny Perez", "A different actor from Manni L. Perez"],
    ["Boobie Ike", "Mike Forbs", "Plays the club and studio boss"],
    ["Dre’Quan Priest", "Naiqui Macabroad", "Plays the label owner"],
    ["Bae-Luxe (Real Dimez)", "Hood Brat", "Half of the rap duo"],
    ["Roxy (Real Dimez)", "Krissy Celess", "The other half of the duo"],
    ["Lori Heder", "Orlagh Cassidy", "Plays Brian’s wife"],
    ["Vicki", "Taryn Manning", "From Orange Is the New Black"],
    ["Mia Caminos", "Roselyn Sanchez", "From Without a Trace"],
    ["Kordell Grant", "Michael Jai White", "From Black Dynamite and Spawn"],
    ["DWNPLY", "Denzel Curry", "Rapper in real life too"],
    ["Kenton Rees", "Machel Montano", "Soca singer from Trinidad and Tobago"],
  ],
};

export default function CharactersPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Characters", path: "/characters" },
        ])}
      />
      <JsonLd data={faqPageJsonLd(characterFaqs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Every confirmed GTA 6 character",
          itemListElement: [...characters, ...supportingCast].map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            url: absoluteUrl(`/characters#${c.slug}`),
          })),
        }}
      />

      <article className="relative mx-auto max-w-4xl px-5 py-16">
        <AdRails />
        <header>
          <p className="text-sm uppercase tracking-wider text-teal">
            GTA VI Guide
          </p>
          <h1 className="mt-2 font-display text-5xl sm:text-6xl">
            <span className="gradient-text">GTA 6 Characters</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            The main characters in GTA 6 are Lucia Caminos and Jason Duval, and
            you play as both. Grand Theft Auto VI is the first game in the series
            with two playable protagonists, and their intertwined,
            Bonnie-and-Clyde story anchors the game in Vice City and the wider
            state of Leonida. Rockstar has since named six more of the people
            around them, and they are all below.
          </p>
        </header>

        <section aria-labelledby="names-heading" className="mt-10 border border-line p-6">
          <h2 id="names-heading" className="font-display text-2xl">
            GTA 6 characters list: every confirmed name
          </h2>
          <p className="mt-2 text-sm text-muted">
            Eight characters named by Rockstar Games, last checked{" "}
            {lastVerified}. Select a name to jump to their profile.
          </p>
          <table className="mt-4 w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs uppercase tracking-wider text-teal">
                <th scope="col" className="py-2 pr-4 font-normal">Character</th>
                <th scope="col" className="py-2 font-normal">Role</th>
              </tr>
            </thead>
            <tbody>
              {[...characters, ...supportingCast].map((c) => (
                <tr key={c.slug} className="border-b border-line/50">
                  <th scope="row" className="py-2 pr-4 font-semibold">
                    <a href={`#${c.slug}`} className="text-pink hover:underline">
                      {c.name}
                    </a>
                  </th>
                  <td className="py-2 text-muted">{c.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <div className="mt-12 space-y-10">
          {characters.map((c) => (
            <section
              key={c.slug}
              id={c.slug}
              aria-labelledby={`${c.slug}-heading`}
              className="overflow-hidden border border-line bg-surface"
            >
              <div className="p-7">
              <p className="text-xs uppercase tracking-wider text-teal">
                {c.role}
              </p>
              <h2
                id={`${c.slug}-heading`}
                className="mt-1 font-display text-3xl sm:text-4xl"
              >
                {c.name}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                {c.summary}
              </p>
              <ul className="mt-5 space-y-2">
                {c.details.map((d) => (
                  <li
                    key={d}
                    className="flex gap-3 text-sm leading-relaxed text-secondary"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pink" />
                    {d}
                  </li>
                ))}
              </ul>
              </div>
            </section>
          ))}
        </div>

        <section aria-labelledby="cast-heading" className="mt-16">
          <h2 id="cast-heading" className="font-display text-3xl">
            The rest of the cast
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">
            Rockstar has put names, faces and short official bios to six more
            people around the pair, and between them they map the two halves of
            Lucia and Jason&rsquo;s Leonida: the smugglers and drifters of the
            Keys at one end, the music money of Vice City at the other. The
            write-ups below are ours; the source is Rockstar&rsquo;s own{" "}
            Only in Leonida{" "}
            pages.
          </p>

          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2">
            {supportingCast.map((c) => (
              <article key={c.slug} id={c.slug}>
                <p className="border-t-2 border-foreground pt-4 text-xs uppercase tracking-wider text-teal">
                  {c.role}
                </p>
                <h3 className="mt-1 font-display text-2xl">{c.name}</h3>
                <p className="mt-3 leading-relaxed text-muted">{c.blurb}</p>
                <p className="mt-3 text-sm leading-relaxed text-secondary">
                  {c.connection}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="voice-heading" id="voice-actors" className="mt-16 scroll-mt-24">
          <h2 id="voice-heading" className="font-display text-3xl">
            GTA 6 voice actors
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">
            Rockstar kept the cast quiet until launch, and the credits settled
            it. <strong className="text-foreground">Dylan Rourke</strong> plays
            Jason and{" "}
            <strong className="text-foreground">Manni L. Perez</strong> plays
            Lucia. These are the main roles, as credited in the game.
          </p>
          <DataTable {...voiceCast} />
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">
            Music fans will hear familiar voices too. Bad Bunny, Lana Del Rey
            and &ldquo;Weird Al&rdquo; Yankovic all have parts on the in-game
            radio, and Kodak Black and Sexyy Red appear as themselves.
          </p>
        </section>

        <AdBreak />

        <section aria-labelledby="duo-heading" className="mt-16 max-w-3xl">
          <h2 id="duo-heading" className="font-display text-3xl">
            Two protagonists — a series first
          </h2>
          <div className="mt-4 space-y-4 text-lg leading-relaxed text-muted">
            <p>
              Grand Theft Auto V let players switch between three leads, but GTA
              VI is the first mainline entry built around a two-hander — a
              criminal couple whose relationship is the spine of the whole game.
              That is a meaningful design change. Where GTA V&rsquo;s Michael,
              Franklin and Trevor lived largely separate lives you dipped between,
              Lucia and Jason are written as a pair, and the story Rockstar
              describes is as much about their bond as about the scores they pull.
            </p>
            <p>
              Rockstar frames the two as a modern outlaw couple — a Bonnie-and-Clyde
              dynamic transplanted into a contemporary, social-media-soaked
              Leonida. Two people the world has counted out, drawn together and
              then pulled into a criminal conspiracy that stretches across the
              state. It reframes the classic Grand Theft Auto rags-to-riches climb
              around a question the series has never really centred before: not
              just &ldquo;can they get rich,&rdquo; but &ldquo;can they hold on to
              each other while they try.&rdquo;
            </p>
          </div>
        </section>

        <section aria-labelledby="lucia-heading" className="mt-12 max-w-3xl">
          <h2 id="lucia-heading" className="font-display text-3xl">
            Why Lucia matters
          </h2>
          <div className="mt-4 space-y-4 text-lg leading-relaxed text-muted">
            <p>
              Lucia Caminos is the first female protagonist in a mainline Grand
              Theft Auto, and the significance is hard to overstate for a series
              this size. Every previous mainline lead — from Tommy Vercetti and CJ
              to Niko Bellic and the GTA V trio — has been a man. Putting Lucia at
              the front as a fully co-equal lead, rather than a supporting figure,
              is the most consequential change to the series&rsquo; point of view
              in its history, and it reshapes the kind of story Rockstar can tell.
            </p>
            <p>
              The reveal introduces her pointedly, following her out of a Leonida
              correctional facility and into a world that has never given her an
              easy option. Rockstar paints her as sharp, pragmatic and done
              accepting the odds — the hunger that drives the partnership. Jason,
              by contrast, is the wearier operator: settled in the Leonida Keys
              when we meet him, a man who grew up among grifters and keeps getting
              pulled back into a life he wants out of. The contrast between her
              drive and his fatigue is what gives the duo its friction.
            </p>
          </div>
        </section>

        <AdBreak />

        <section aria-labelledby="unknown-heading" className="mt-12 max-w-3xl">
          <h2 id="unknown-heading" className="font-display text-3xl">
            What&rsquo;s confirmed, and what isn&rsquo;t
          </h2>
          <div className="mt-4 space-y-4 text-lg leading-relaxed text-muted">
            <p>
              Rockstar has established who its cast are, where they start and how
              they connect. What the official bios stop short of is everything
              that happens next, and this page stays free of story spoilers for
              the same reason. If you want to know how it finishes, our{" "}
              <Link
                href="/endings"
                className="font-semibold text-pink hover:underline"
              >
                GTA 6 endings guide
              </Link>{" "}
              covers every outcome.
            </p>
            <p>
              Some details people search for are still unknown. Rockstar has never
              published ages or heights for Lucia or Jason. Figures like
              5&prime;3&Prime; for Lucia and 6&prime;1&Prime; for Jason are quoted
              confidently across the web, but they originate from fan wikis rather
              than any Rockstar source, and the ages attached to the pair are
              usually extrapolated from the real Bonnie-and-Clyde timeline. Both
              read as adults in their twenties or thirties on screen. Beyond that,
              the honest answer is that we do not know — and neither does anyone
              quoting a precise number.
            </p>
            <p>
              The character write-ups on this page are drawn from Rockstar&rsquo;s
              official trailers and reveals, and the cast list from the
              game&rsquo;s credits. Fan discussion and trailer breakdowns live in
              our clearly labelled{" "}
              <Link
                href="/community"
                className="font-semibold text-pink hover:underline"
              >
                community section
              </Link>
              .
            </p>
          </div>
        </section>

        <section aria-labelledby="character-faq-heading" className="mt-12">
          <h2 id="character-faq-heading" className="font-display text-3xl">
            GTA 6 characters FAQ
          </h2>
          <FaqGrid items={characterFaqs} className="mt-6" />
          <p className="mt-6 text-muted">
            Want to see them in motion? Every character above appears in the
            official footage on our{" "}
            <Link href="/trailers" className="font-semibold text-pink hover:underline">
              GTA 6 trailers
            </Link>{" "}
            page.
          </p>
        </section>
      </article>
      <RelatedLinks current="characters" />
    </>
  );
}
