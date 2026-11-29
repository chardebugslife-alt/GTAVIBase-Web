import type { Metadata } from "next";
import Link from "next/link";
import { AdRails } from "@/components/AdRails";
import { AdBreak } from "@/components/AdUnit";
import { FaqGrid } from "@/components/FaqGrid";
import { PageFigure } from "@/components/PageFigure";
import { JsonLd } from "@/components/JsonLd";
import { RelatedLinks } from "@/components/RelatedLinks";
import { SpoilerNotice } from "@/components/SourceList";
import { pageMetadata, breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo";
import {
  strangersAndFreaks,
  otherOptional,
  strangersCharacters,
  characterTrophies,
  strangersFaqs,
  type ChapterMissions,
  type SideMission,
} from "@/lib/strangers";

const total = (list: ChapterMissions[]) =>
  list.reduce((n, c) => n + c.missions.length, 0);
const chapterImages: Record<number, { name: string; alt: string }> = {
  1: { name: "vi/grassrivers_01.webp", alt: "Official GTA VI screenshot of the Grassrivers swamp in Leonida" },
  2: { name: "vi/mount_kalaga_national_park_01.webp", alt: "Official GTA VI screenshot of Mount Kalaga National Park" },
  3: { name: "vi/vice_city_02.webp", alt: "Official GTA VI screenshot of Vice City" },
  4: { name: "vi/leonida_keys_01.webp", alt: "Official GTA VI screenshot of the Leonida Keys" },
};
const otherImages: Record<number, { name: string; alt: string }> = {
  1: { name: "vi/cal_hampton_02.webp", alt: "Official GTA VI artwork of Cal Hampton" },
  2: { name: "vi/port_gellhorn_02.webp", alt: "Official GTA VI screenshot of Port Gellhorn" },
};
const sfTotal = total(strangersAndFreaks);
const otherTotal = total(otherOptional);

export const metadata: Metadata = pageMetadata({
  title: "GTA 6 Strangers & Freaks and Side Missions List",
  description: `Every GTA 6 Strangers & Freaks mission (${sfTotal}) and optional side mission (${otherTotal}), grouped by chapter, with who gives them, how strands work, trophies and 100% completion.`,
  path: "/strangers-and-freaks",
});

function MissionCard({ mission }: { mission: SideMission }) {
  return (
    <li className="flex flex-col border border-line bg-surface p-4">
      <h4 className="font-semibold leading-snug text-foreground">{mission.name}</h4>
      {mission.giver && (
        <p className="mt-1 text-xs uppercase tracking-wider text-teal">
          {mission.giver}
        </p>
      )}
      <p className="mt-2 text-sm leading-relaxed text-muted">{mission.summary}</p>
    </li>
  );
}

function ChapterBlock({
  data,
  idPrefix,
  image,
}: {
  data: ChapterMissions;
  idPrefix: string;
  image?: { name: string; alt: string };
}) {
  return (
    <div id={`${idPrefix}-ch${data.chapter}`} className="mt-10 scroll-mt-24">
      <div className="flex items-baseline justify-between gap-4 border-b border-line pb-2">
        <h3 className="font-display text-xl sm:text-2xl">Chapter {data.chapter}</h3>
        <span className="text-sm text-muted">{data.missions.length} missions</span>
      </div>
      {image && (
        <PageFigure name={image.name} alt={image.alt} caption={`Chapter ${data.chapter}`} className="mt-4" />
      )}
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {data.missions.map((mission) => (
          <MissionCard key={mission.name} mission={mission} />
        ))}
      </ul>
    </div>
  );
}

export default function StrangersAndFreaksPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Missions", path: "/missions" },
          { name: "Strangers & Freaks", path: "/strangers-and-freaks" },
        ])}
      />
      <JsonLd data={faqPageJsonLd(strangersFaqs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "GTA 6 Strangers & Freaks and Side Missions",
          about: "Optional Strangers & Freaks and side missions in Grand Theft Auto VI",
        }}
      />
      <div className="relative mx-auto max-w-5xl px-4 py-12 sm:px-5 sm:py-16">
        <AdRails />
        <header>
          <p className="text-sm uppercase tracking-wider text-teal">GTA VI Guide</p>
          <h1 className="mt-2 font-display text-4xl sm:text-6xl">
            <span className="gradient-text">Strangers &amp; Freaks and Side Missions</span>
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            Across Leonida, Jason and Lucia cross paths with eccentric locals: a
            Skunk Ape hunter, a dirt bike gang leader, a smuggling pilot and many
            more. Each one hands out a short strand of optional missions. This page
            lists all {sfTotal} Strangers &amp; Freaks missions and {otherTotal}{" "}
            other optional side missions, grouped by the chapter where they open up.
          </p>
          <SpoilerNotice>
            Mission descriptions are short and avoid story spoilers, but names
            alone can hint at what is coming.
          </SpoilerNotice>
          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              [String(sfTotal), "Strangers & Freaks missions"],
              [String(otherTotal), "Other optional missions"],
              [String(strangersCharacters.length), "Strand characters"],
              ["8", "Strands for the trophy"],
            ].map(([n, label]) => (
              <div key={label} className="border border-line bg-surface p-4">
                <dt className="text-xs uppercase tracking-wider text-muted">{label}</dt>
                <dd className="mt-1 font-display text-3xl gradient-text">{n}</dd>
              </div>
            ))}
          </dl>
          <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-2 text-sm">
            {[
              ["#strangers", "Strangers & Freaks"],
              ["#other", "Other optional missions"],
              ["#how-it-works", "How strands work"],
              ["#characters", "Characters"],
              ["#trophies", "Trophies"],
              ["#completion", "100% completion"],
              ["#faq", "FAQ"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="border border-line px-3 py-1.5 text-secondary hover:border-pink hover:text-pink"
              >
                {label}
              </a>
            ))}
          </nav>
        </header>

        <PageFigure
          name="vi/port_gellhorn_01.webp"
          alt="Official GTA VI screenshot of Port Gellhorn, home to several Strangers & Freaks strands"
          caption="Port Gellhorn, home to several Strangers & Freaks strands"
          priority
          className="mt-10"
        />

        <section id="strangers" aria-labelledby="strangers-heading" className="mt-14 scroll-mt-24">
          <h2 id="strangers-heading" className="font-display text-2xl sm:text-3xl">
            Strangers &amp; Freaks missions list
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted">
            Missions sit in the chapter where their strand first becomes available.
            Once a strand has started it stays available after the story. Plain
            favors and errands are in the{" "}
            <a href="#other" className="font-semibold text-pink hover:underline">
              other optional missions
            </a>{" "}
            section, and main story missions are in the{" "}
            <Link href="/missions" className="font-semibold text-pink hover:underline">
              missions guide
            </Link>
            .
          </p>
          {strangersAndFreaks.map((c, i) => (
            <div key={c.chapter}>
              {i === 2 && <AdBreak />}
              <ChapterBlock data={c} idPrefix="sf" image={chapterImages[c.chapter]} />
            </div>
          ))}
        </section>

        <AdBreak />

        <section id="other" aria-labelledby="other-heading" className="mt-14 scroll-mt-24">
          <h2 id="other-heading" className="font-display text-2xl sm:text-3xl">
            Other optional missions
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted">
            These are side tasks rather than Strangers &amp; Freaks strands, such as
            favors for Shirley, Cal or Yasmani and errands with Lucia. None of them
            count towards the Strangers &amp; Freaks trophy.
          </p>
          {otherOptional.map((c) => (
            <ChapterBlock key={c.chapter} data={c} idPrefix="other" image={otherImages[c.chapter]} />
          ))}
        </section>

        <section id="how-it-works" aria-labelledby="how-heading" className="mt-14 max-w-3xl scroll-mt-24">
          <h2 id="how-heading" className="font-display text-2xl sm:text-3xl">
            How Strangers &amp; Freaks work
          </h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-base leading-relaxed text-muted">
            <li>Some characters show up during the story, others only when you go looking for them.</li>
            <li>After a mission, the next one in the strand can take several in-game days to arrive, or carry over into a later chapter.</li>
            <li>A strand that has started stays available, apart from a few time-sensitive missions.</li>
            <li>Most strands can be played as either Jason or Lucia. A few are locked to one of them, or must be started without your partner.</li>
          </ul>
        </section>

        <section id="characters" aria-labelledby="chars-heading" className="mt-14 scroll-mt-24">
          <h2 id="chars-heading" className="font-display text-2xl sm:text-3xl">
            Strangers &amp; Freaks characters
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {strangersCharacters.map((c) => (
              <li key={c.name} className="flex items-center justify-between border border-line bg-surface px-4 py-3">
                <span className="font-semibold text-foreground">{c.name}</span>
                <span className="text-xs uppercase tracking-wider text-muted">Ch. {c.chapter}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="trophies" aria-labelledby="trophy-heading" className="mt-14 max-w-3xl scroll-mt-24">
          <h2 id="trophy-heading" className="font-display text-2xl sm:text-3xl">
            Trophies and achievements
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            The <strong className="text-foreground">Strangers &amp; Freaks</strong>{" "}
            trophy unlocks after you complete 8 strands. The game does not show
            which strands count. Community testing points to Kirk, Yago, Pilot Pete,
            Papa Audacity, Alvan&rsquo;s Missing Tourists, Dr. Merle&rsquo;s No
            Flushers and Freddie counting, while Billy, Andy, Yasmani, Tyrone, Eddie
            Acosta and Shirley do not.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {characterTrophies.map((t) => (
              <div key={t.trophy} className="border border-line bg-surface p-4">
                <h3 className="font-semibold text-foreground">{t.trophy}</h3>
                <p className="mt-1 text-sm text-muted">{t.how}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="completion" aria-labelledby="completion-heading" className="mt-14 max-w-3xl scroll-mt-24">
          <h2 id="completion-heading" className="font-display text-2xl sm:text-3xl">
            Strangers &amp; Freaks and 100% completion
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Strangers &amp; Freaks missions count towards the optional tasks needed
            for 100% completion. Because started strands stay open after the story,
            you can finish most of them later. The only ones to watch are the
            time-sensitive missions, Race Against Yago and Pick Up Shayna. For
            more to do in Leonida, see the{" "}
            <Link href="/easter-eggs" className="font-semibold text-pink hover:underline">
              easter egg guide
            </Link>{" "}
            and{" "}
            <Link href="/locations" className="font-semibold text-pink hover:underline">
              item locations
            </Link>
            .
          </p>
        </section>

        <section id="faq" aria-labelledby="faq-heading" className="mt-14 scroll-mt-24">
          <h2 id="faq-heading" className="font-display text-2xl sm:text-3xl">
            Strangers &amp; Freaks FAQ
          </h2>
          <FaqGrid items={strangersFaqs} className="mt-5" />
        </section>
      </div>
      <RelatedLinks current="missions" className="mx-auto max-w-5xl px-4 sm:px-5" />
    </>
  );
}
