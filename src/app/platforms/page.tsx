import type { Metadata } from "next";
import { AdRails } from "@/components/AdRails";
import Link from "next/link";
import { Analysis } from "@/components/Analysis";
import { JsonLd } from "@/components/JsonLd";
import { DataTable, type TableData } from "@/components/DataTable";
import { FaqGrid } from "@/components/FaqGrid";
import { RelatedLinks } from "@/components/RelatedLinks";
import { pageMetadata, breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo";
import { absoluteUrl, editorial } from "@/lib/site";
import { platformFaqs } from "@/lib/data";
import { AdBreak } from "@/components/AdUnit";

export const metadata: Metadata = pageMetadata({
  title: "GTA 6 Platforms: PC, Xbox, PS5 & PS4 Explained",
  description:
    "Is GTA 6 on PC, Xbox One, PS4 or Switch? It is out on PS5 and Xbox Series X|S only. See how each console runs it, the 212 GB file size and the PC release rumors.",
  path: "/platforms",
});

/** Bump when the platform picture changes or the page is re-checked. */
const lastVerified = "December 20, 2026";
const lastVerifiedIso = "2026-12-20";

const platforms = [
  {
    name: "PlayStation 5",
    status: "Out now",
    note: "Runs at 30fps, with DualSense haptics and 3D audio.",
  },
  {
    name: "PS5 Pro",
    status: "Out now",
    note: "Still 30fps, but the steadiest version and the only one with ray-traced shadows.",
  },
  {
    name: "Xbox Series X",
    status: "Out now",
    note: "Runs at 30fps, and very close to a standard PS5.",
  },
  {
    name: "Xbox Series S",
    status: "Out now",
    note: "The same game at a lower resolution, with more frame rate dips.",
  },
  {
    name: "Xbox One",
    status: "Cloud only",
    note: "Streams through Xbox Cloud Gaming at Series S settings. There is nothing to install.",
  },
  {
    name: "PC",
    status: "Not announced",
    note: "No version, date or system requirements. Reports of an early 2027 release are unconfirmed.",
  },
  {
    name: "PS4",
    status: "Not supported",
    note: "There is no PS4 version.",
  },
  {
    name: "Switch, Switch 2, Steam Deck, mobile",
    status: "Not announced",
    note: "Rockstar has announced nothing for these.",
  },
];

/** Post-launch test results, rounded: how each console actually runs the game. */
const performanceTable: TableData = {
  head: ["Console", "Resolution", "Frame rate in testing"],
  rows: [
    ["PS5 Pro", "1440p to 4K, sharpened with PSSR", "Almost always 30fps, with rare dips to about 24"],
    ["PS5", "1440p to 4K", "Mostly 30fps, with dips to the high 20s and low 20s at worst"],
    ["Xbox Series X", "1440p to 4K", "Mostly 30fps, with dips to the high 20s and low 20s at worst"],
    ["Xbox Series S", "720p to about 1080p", "Often 25 to 30fps, and about 20 in heavy destruction"],
  ],
};

/** How long PC players waited for Rockstar's recent games. */
const pcGaps: TableData = {
  head: ["Game", "Consoles", "PC", "Wait"],
  rows: [
    ["GTA 4", "April 2008", "December 2008", "About 7 months"],
    ["GTA 5", "September 2013", "April 2015", "About 19 months"],
    ["Red Dead Redemption 2", "October 2018", "November 2019", "About 12 months"],
    ["GTA 6", "November 2026", "Not announced", "Unknown"],
  ],
};

function platformsJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "GTA 6 Platforms",
    url: absoluteUrl("/platforms"),
    dateModified: lastVerifiedIso,
    isPartOf: { "@type": "WebSite", name: "GTA VI Base", url: absoluteUrl("/") },
    author: { "@type": "Organization", name: editorial.author },
  };
}

const link = "font-semibold text-pink hover:underline";

export default function PlatformsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Platforms", path: "/platforms" },
        ])}
      />
      <JsonLd data={platformsJsonLd()} />
      <JsonLd data={faqPageJsonLd(platformFaqs)} />

      <article className="relative mx-auto max-w-4xl px-5 py-16">
        <AdRails />
        <header>
          <p className="text-sm uppercase tracking-wider text-teal">
            GTA VI Guide
          </p>
          <h1 className="mt-2 font-display text-5xl sm:text-6xl">
            <span className="gradient-text">GTA 6 Platforms</span>
          </h1>
          <p
            data-quick-answer
            className="mt-5 max-w-2xl text-lg leading-relaxed text-muted"
          >
            GTA 6 is out on{" "}
            <strong className="text-foreground">
              PlayStation 5 and Xbox Series X|S
            </strong>{" "}
            and nothing else. It runs at 30fps on every console. Xbox One owners
            can stream it, there is no PS4 version, and Rockstar has not
            announced a PC version. Below is the status of every platform people
            ask about, how each console performs and how much space you need.
            Last checked {lastVerified}.
          </p>
        </header>

        <section aria-labelledby="table-heading" className="mt-10">
          <h2 id="table-heading" className="font-display text-3xl">
            GTA 6 platforms at a glance
          </h2>
          <table className="mt-5 w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs uppercase tracking-wider text-teal">
                <th scope="col" className="py-2 pr-4 font-normal">Platform</th>
                <th scope="col" className="py-2 pr-4 font-normal">Status</th>
                <th scope="col" className="py-2 font-normal">Notes</th>
              </tr>
            </thead>
            <tbody>
              {platforms.map((p) => (
                <tr key={p.name} className="border-b border-line/50 align-top">
                  <th scope="row" className="py-3 pr-4 font-semibold">
                    {p.name}
                  </th>
                  <td className="py-3 pr-4 text-secondary">{p.status}</td>
                  <td className="py-3 text-muted">{p.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section aria-labelledby="pc-heading" id="pc" className="mt-14 max-w-3xl scroll-mt-24">
          <h2 id="pc-heading" className="font-display text-3xl">
            Is GTA 6 coming to PC?
          </h2>
          <div className="mt-4 space-y-4 text-lg leading-relaxed text-muted">
            <p>
              Not officially. Rockstar has not announced GTA 6 for PC, given a
              date or published system requirements. A PC version is widely
              expected because GTA 4, GTA 5 and Red Dead Redemption 2 all got one,
              but each of them made PC players wait.
            </p>
          </div>
          <DataTable {...pcGaps} />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            <p>
              The date you will see repeated most is the first quarter of 2027.
              It comes from an October 2026 press report that relied on unnamed
              sources, and Rockstar has not commented. Treat it as a rumor.
            </p>
            <p>
              Until there is an announcement, every &ldquo;GTA 6 PC
              download&rdquo; is fake, including Steam pages, emulators and
              leaked builds. Files like that are a common way to spread malware.
              Any system requirements list is a guess too.
            </p>
          </div>
        </section>

        <AdBreak />

        <section aria-labelledby="xbox-heading" id="xbox" className="mt-12 max-w-3xl scroll-mt-24">
          <h2 id="xbox-heading" className="font-display text-3xl">
            GTA 6 on Xbox: Series X, Series S and Xbox One
          </h2>
          <div className="mt-4 space-y-4 text-lg leading-relaxed text-muted">
            <p>
              GTA 6 came out on Xbox Series X and Series S on the same day as
              PS5, November 19, 2026. The game has the same content on both. The
              Series S version is softer and drops frames more often, and it
              fills more than half of the usable space on the 512 GB model.
            </p>
            <p>
              You can&rsquo;t install it on Xbox One, and that includes the One
              S and One X. You can stream it through Xbox Cloud Gaming instead.
              The game runs on Microsoft&rsquo;s servers at Series S settings,
              so a fast, steady connection matters more than the console.
            </p>
            <p>
              If your Xbox ran the game at the wrong frame rate after you resumed it,
              that was a bug. Rockstar fixed it in the November 30 update.
            </p>
          </div>
        </section>

        <section aria-labelledby="ps4-heading" id="ps4" className="mt-12 max-w-3xl scroll-mt-24">
          <h2 id="ps4-heading" className="font-display text-3xl">
            Is GTA 6 on PS4 or Nintendo Switch?
          </h2>
          <div className="mt-4 space-y-4 text-lg leading-relaxed text-muted">
            <p>
              No. Rockstar built GTA 6 for the current generation of consoles,
              so there is no PS4 or PS4 Pro version and no disc that upgrades
              one. Nothing has been announced for Switch, Switch 2, Steam Deck
              or phones either.
            </p>
            <p>
              If you are staying on older hardware for now, several of the{" "}
              <Link href="/games-like-gta-6" className={link}>
                games like GTA 6
              </Link>{" "}
              do run on PS4 and Xbox One.
            </p>
          </div>
        </section>

        <AdBreak />

        <section aria-labelledby="perf-heading" id="performance" className="mt-12 max-w-3xl scroll-mt-24">
          <h2 id="perf-heading" className="font-display text-3xl">
            GTA 6 frame rate and resolution: 30fps, 60fps and 4K
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            GTA 6 runs at 30fps on every console. There is no 60fps mode, no
            40fps mode and no graphics setting to choose between. The updates on
            November 30 and December 8 didn&rsquo;t add one. These are the
            results of technical tests after launch:
          </p>
          <DataTable {...performanceTable} />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            <p>
              The PS5 Pro spends its extra power on image quality. It uses
              Sony&rsquo;s PSSR upscaling for a cleaner picture and is the only
              console with ray-traced shadows. It is the best way to play, but it
              is not a faster one.
            </p>
            <p>
              Every PS5 also gets DualSense haptic feedback, which you can adjust
              in the accessibility settings, and Tempest 3D Audio. Remote Play
              works on both PlayStation and Xbox.
            </p>
          </div>
        </section>

        <section aria-labelledby="storage-heading" id="file-size" className="mt-12 max-w-3xl scroll-mt-24">
          <h2 id="storage-heading" className="font-display text-3xl">
            GTA 6 file size and physical copies
          </h2>
          <div className="mt-4 space-y-4 text-lg leading-relaxed text-muted">
            <p>
              GTA 6 needs up to 212 GB, depending on your console. Clear more
              than that before you start, because updates need working space too.
            </p>
            <p>
              The boxed version won&rsquo;t save you the download. It contains a
              code and no disc, and the Ultimate Edition is digital only. Prices
              and contents are in our{" "}
              <Link href="/editions" className={link}>
                editions and price guide
              </Link>
              , and the launch timeline is in the{" "}
              <Link href="/release-date" className={link}>
                release date guide
              </Link>
              .
            </p>
          </div>
        </section>

        <section aria-labelledby="choose-heading" className="mt-12 max-w-3xl">
          <h2 id="choose-heading" className="font-display text-3xl">
            Which console should you play GTA 6 on?
          </h2>
          <div className="mt-4 space-y-4 text-lg leading-relaxed text-muted">
            <p>
              If you already own a PS5 or an Xbox Series X, play it there. The
              two are close enough that your friends list should decide it. If you
              are buying a console for GTA 6, a PS5 Pro gives you the cleanest
              picture and a standard PS5 or Series X gives you nearly the same
              game for less. The Series S is the cheapest way in, as long as you
              can accept a softer image.
            </p>
            <p>
              Choose the console your friends have if you care about playing
              together one day. There is{" "}
              <Link href="/online" className={link}>
                no GTA 6 Online yet
              </Link>
              , and nobody has promised crossplay.
            </p>
          </div>
        </section>

        <section aria-labelledby="wing-heading" id="chicken-wing" className="mt-12 max-w-3xl scroll-mt-24">
          <h2 id="wing-heading" className="font-display text-3xl">
            Can GTA 6 be played on a chicken wing?
          </h2>
          <div className="mt-4 space-y-4 text-lg leading-relaxed text-muted">
            <p>
              No. A chicken wing has no processor, no storage and nowhere to plug
              in a controller. It would also need 212 GB of free space, and most
              wings ship with none.
            </p>
            <p>
              The question is a joke that spread in 2026, when people started
              asking search engines and AI assistants whether GTA 6 would run on
              toasters, air fryers and cats to see what they would say. The real
              answer never changes: you need a PS5 or an Xbox Series X|S.
            </p>
          </div>
        </section>

        <AdBreak />

        <Analysis heading="The 30fps debate: where players split">
          <p>
            Rockstar&rsquo;s wording was &ldquo;targeting 30 frames per
            second,&rdquo; and the reaction divided into two camps. One side,
            including players with long hours on PS5 Pro, argues that 30fps is
            perfectly playable in a game like this and that a 60fps mode would
            force cuts to ray tracing and other effects the game was built
            around. The other side wants a performance option as a matter of
            principle, especially PS5 Pro owners who expected one, and points
            to how smooth the series has felt after later upgrades.
          </p>
          <p>
            We think the sceptics of a 60fps mode have the better technical
            argument. The game keeps a lot on screen at once, with dense traffic,
            crowds and aircraft, so the limit is likely the simulation as well as
            the graphics. That would explain why the PS5 Pro gets better image
            quality and ray-traced shadows rather than more frames. It does not
            make the complaints wrong: for some players frame rate is the whole
            experience. Two updates have now come out without
            a performance mode, so we would not buy a console on the hope of
            one.
          </p>
          <p>
            The missing platforms follow the same logic. Cloud play on Xbox One
            and no PS4 version point to a game not designed to scale down, and a
            PC release is still unannounced. Pick the console you already own and
            do not wait on a version that has not been promised.
          </p>
        </Analysis>

        <section aria-labelledby="faq-heading" className="mt-12">
          <h2 id="faq-heading" className="font-display text-3xl">
            GTA 6 platforms FAQ
          </h2>
          <FaqGrid items={platformFaqs} className="mt-6" />
        </section>

        <section aria-labelledby="sources-heading" className="mt-12 border-t border-line pt-6">
          <p className="mt-3 text-sm text-muted">
            Written by {editorial.author}. Platform status comes from Rockstar
            Games; press reporting and analyst readings are labelled as such and
            are not Rockstar statements.
          </p>
        </section>
      </article>
      <RelatedLinks current="platforms" />
    </>
  );
}
