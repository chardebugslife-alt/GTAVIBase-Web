import { AdRails } from "@/components/AdRails";
import { Fragment } from "react";
import Link from "@/components/SiteLink";
import { FaqGrid } from "@/components/FaqGrid";
import { JsonLd } from "@/components/JsonLd";
import { videoGameJsonLd, videoObjectJsonLd } from "@/lib/seo";
import { gameFacts } from "@/lib/site";
import { blogPosts } from "@/lib/blog";
import { itemLocations } from "@/lib/locations";
import { howToArticles } from "@/lib/how-to";
import {
  characters,
  faqs,
  trailers,
  editions,
  community,
  communityCategories,
  news,
  places,
  vehicleRoundup,
} from "@/lib/data";
import { mediaKey } from "@/lib/media";
import { AdBreak } from "@/components/AdUnit";
import { PhotoOrArt } from "@/components/PhotoOrArt";

const categoryBySlug = Object.fromEntries(
  communityCategories.map((c) => [c.slug, c]),
);

/** Two large feature cards under the hero heading, side by side. */
const featureCards = [
  { href: "/map", title: "Map", blurb: "Explore the interactive map of Leonida.", image: "/images/map-hero.webp", alt: places[1].imageAlt },
  { href: "/how-to", title: "How-To Guides", blurb: "Step by step, with our own in-game screenshots.", image: "/images/how-to-hero.webp", alt: "Driver holding the in-game phone with the Scooter Bros app open, the first step of repairing a vehicle in GTA 6" },
];

/** 16:9 image tiles linking to each section. */
const tiles = [
  { href: "/map", title: "Map", image: mediaKey("vi/vice_city_03.webp"), alt: "Vice City from above: hotels, apartment towers and palm-lined streets beside a rooftop basketball court" },
  { href: "/money", title: "Money Methods", image: "/images/money-van-duplication-step-6.webp", alt: "GTA 6 character carrying two bags of cash with the balance doubled to $57,600" },
  { href: "/missions", title: "Missions", image: vehicleRoundup[5].image, alt: vehicleRoundup[5].imageAlt },
  { href: "/strangers-and-freaks", title: "Strangers & Freaks", image: mediaKey("vi/grassrivers_01.webp"), alt: "Three sunburnt Grassrivers locals with rifles lounging by an airboat next to a dead alligator" },
  { href: "/weapons", title: "Weapons", image: "/images/weapons/556-assault-rifle.webp", alt: "The 556 Assault Rifle from GTA 6's weapon database" },
  { href: "/vehicles", title: "Vehicles", image: "/images/vehicles/pegassi-tempesta.webp", alt: "Pegassi Tempesta supercar in GTA 6" },
  { href: "/characters", title: "Characters", image: characters[0].image, alt: characters[0].imageAlt },
  { href: "/easter-eggs", title: "Easter Eggs", image: mediaKey("vi/leonida_keys_04.webp"), alt: "Divers and a sea turtle exploring a coral-covered wreck off the Leonida Keys" },
  { href: "/trailers", title: "Trailers", image: trailers[1].thumbnail, alt: "Key art for GTA VI: An Extended Look, with Jason and Lucia in bandanas outside a gas station" },
  { href: "/editions", title: "Editions & Price", image: editions[0].image, alt: `${editions[0].name} artwork` },
  { href: "/release-date", title: "Release Date", image: trailers[0].thumbnail, alt: "GTA VI key art of Jason and Lucia by a red car, dated November 19, 2026" },
  { href: "/cheats", title: "Cheats", image: vehicleRoundup[6].image, alt: vehicleRoundup[6].imageAlt },
  { href: "/gameplay", title: "Gameplay", image: "/images/online-friends.webp", alt: "Jason playing pool in a bar with Cal Hampton in GTA 6" },
  { href: "/platforms", title: "PC, Xbox & PS5", image: "/images/real-life-airboat.webp", alt: "An airboat seen from above among lily pads and alligators in GTA 6" },
  { href: "/online", title: "GTA 6 Online", image: "/images/online-hero.webp", alt: "GTA VI cover art with Jason, Lucia and other characters around the logo" },
  { href: "/endings", title: "Endings (spoilers)", image: "/images/endings-hero.webp", alt: "GTA VI key art of Jason and Lucia on the Vice City waterfront at night" },
  { href: "/real-life-locations", title: "GTA 6 vs Real Life", image: "/images/real-life-downtown-night.webp", alt: "Downtown Vice City at night in GTA 6, with the Sahara Arena and a lit Ferris wheel" },
  { href: "/collectors-edition", title: "Collector's Edition", image: "/images/collectors-edition-hero.webp", alt: "Artwork for The Goodtime State Vice City Collection" },
  { href: "/games-like-gta-6", title: "Games Like GTA 6", image: "/images/games-like-gta-6-wildlife.webp", alt: "A panther stalking deer at a forest stream in GTA 6" },
  { href: "/how-to/cars-without-trackers", title: "No-Tracker Cars", image: "/images/how-to-no-tracker-cars-thumb.webp", alt: "A blue sedan on tall rims driving past painted flyover pillars in Vice City in GTA 6" },
  { href: "/wallpapers", title: "4K Wallpapers", image: "/images/wallpapers-hero.webp", alt: "GTA 6 wallpaper of Jason and Lucia holding each other on a beach at sunset" },
  { href: "/how-to/rob-bank-vaults", title: "Bank Vaults", image: "/images/how-to-bank-vaults-thumb.webp", alt: "Jason and Lucia in black tactical gear in the doorway of an open bank vault in GTA 6" },
  { href: "/how-to/85-sentinel-location", title: "'85 Sentinel", image: "/images/how-to-85-sentinel-thumb.webp", alt: "Map of Southside, Vice City with a pink pin on the Übermacht showroom" },
  { href: "/how-to/key-cloner", title: "Key Cloner", image: "/images/how-to-key-cloner-thumb.webp", alt: "Jason holding his phone on Ocean Beach at night in GTA 6" },
  { href: "/choices", title: "Story Choices (spoilers)", image: "/images/choices-hero.webp", alt: "Jason and Lucia seen from behind, walking towards a burning car at night in GTA 6" },
  { href: "/how-to/jet-ski-dog-location", title: "Jet Ski Dog", image: "/images/how-to-jet-ski-dog-riding-thumb.webp", alt: "The Jet Ski Dog in green goggles riding a jet ski with Jason in GTA 6" },
  { href: "/how-to/get-helicopters-and-planes", title: "Helicopters & Planes", image: "/images/how-to-helicopters-planes-thumb.webp", alt: "Polished silver propeller plane parked on a runway at Wild Hog Point in GTA 6" },
  { href: "/how-to/repair-vehicle", title: "Repair Your Car", image: "/images/how-to-repair-vehicle-thumb.webp", alt: "Damaged, smoking blue SUV on the roadside in GTA 6, ready to be repaired with the Scooter Bros app" },
];

/** Latest articles: news, newest first. */
const latestArticles = [...news]
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, 10);

/** Mixed "latest content" cards from guides, blog and community. */
const latestContent = [
  ...howToArticles.map((a) => ({
    href: `/how-to/${a.slug}`,
    title: a.title,
    label: "How-to",
    date: a.published,
    image: a.thumbnail.src,
    alt: a.thumbnail.alt,
    remote: false,
  })),
  ...itemLocations.map((l) => ({
    href: `/locations/${l.slug}`,
    title: l.name + " location",
    label: "Item location",
    date: l.updated,
    image: `https://i.ytimg.com/vi/${l.youtubeId}/hqdefault.jpg`,
    alt: `Thumbnail of our video showing the ${l.name} location`,
    remote: true,
  })),
  ...blogPosts.map((p) => ({
    href: `/blog/${p.slug}`,
    title: p.title,
    label: "Blog",
    date: p.date,
    image: p.image ?? places[0].image,
    alt: p.imageAlt ?? places[0].imageAlt,
    remote: false,
  })),
  ...community.map((p) => ({
    href: `/community/${p.slug}`,
    title: p.title,
    label: categoryBySlug[p.category].label,
    date: p.date,
    image: p.image ?? places[2].image,
    alt: p.imageAlt ?? places[2].imageAlt,
    remote: false,
  })),
]
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, 12);

const quickFacts = [
  { label: "Release date", value: gameFacts.releaseDateLabel },
  { label: "Developer", value: gameFacts.developer },
  { label: "Setting", value: "Vice City, Leonida" },
  { label: "Platforms", value: "PS5 · Xbox Series X|S" },
];

/** Shared shell: the concept's 1120px measure with a 28px gutter. */
const SHELL = "mx-auto max-w-[1120px] px-5 sm:px-7";

/** A section opener: ink rule, eyebrow heading, optional link on the right. */
function SectionHead({
  title,
  id,
  href,
  linkLabel,
}: {
  title: string;
  id?: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="rule-top flex items-baseline justify-between gap-5">
      <h2 id={id} className="eyebrow">
        {title}
      </h2>
      {href && linkLabel && (
        <Link
          href={href}
          className="shrink-0 text-[13px] font-medium text-muted transition-colors hover:text-accent-deep"
        >
          {linkLabel} →
        </Link>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd data={videoGameJsonLd()} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...videoObjectJsonLd(trailers[0]),
        }}
      />

      <div className={`${SHELL} relative`}>
        <AdRails wide />
        {/* Hero */}
        <section className="max-w-[860px] pb-14 pt-16 sm:pt-21">
          <p className="eyebrow text-accent-deep">
            The independent GTA VI information hub
          </p>
          <h1 className="mt-6 text-[clamp(40px,6.4vw,74px)] font-semibold leading-[1.02] tracking-[-0.038em]">
            Everything about GTA 6
          </h1>
        </section>

        {/* Feature cards */}
        <section aria-label="Featured" className="grid gap-4 sm:grid-cols-2">
          {featureCards.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="group relative block aspect-video overflow-hidden bg-black"
            >
              <PhotoOrArt src={c.image} seed={c.title} alt={c.alt} sizes="(max-width: 640px) 100vw, 532px" />
              <span className="absolute inset-x-0 bottom-0 grid gap-1 bg-gradient-to-t from-black/85 to-transparent p-5 text-white sm:p-7">
                <span className="text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">
                  {c.title}
                </span>
                <span className="text-[15px] leading-snug text-white/85">
                  {c.blurb}
                </span>
              </span>
            </Link>
          ))}
        </section>

        {/* Category tiles */}
        <section aria-labelledby="explore-heading" className="mt-14">
          <SectionHead id="explore-heading" title="GTA 6 hub" href="/how-to" linkLabel="How-to guides" />
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {tiles.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                className="group relative block aspect-video overflow-hidden bg-black"
              >
                <PhotoOrArt src={t.image} seed={t.title} alt={t.alt} sizes="(max-width: 1024px) 50vw, 264px" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-3 text-base font-semibold text-white sm:text-lg">
                  {t.title}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Latest articles */}
        <AdBreak />

        <section aria-labelledby="articles-heading" className="mt-18">
          <SectionHead id="articles-heading" title="Latest articles" href="/news" linkLabel="All news" />
          <div className="mt-6 grid gap-x-5 gap-y-7 sm:grid-cols-2">
            {latestArticles.map((a) => (
              <Link key={a.slug} href={`/news/${a.slug}`} className="group grid grid-cols-[132px_minmax(0,1fr)] items-start gap-4 sm:grid-cols-[160px_minmax(0,1fr)]">
                <span className="relative block aspect-video w-full overflow-hidden bg-surface">
                  <PhotoOrArt src={a.image} seed={a.title} alt={a.imageAlt} sizes="160px" />
                </span>
                <span className="grid gap-1.5">
                  <span className="text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] group-hover:text-accent-deep">
                    {a.title}
                  </span>
                  <span className="text-[13px] text-muted">{a.dateLabel}</span>
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/news" className="btn-accent">Show more</Link>
          </div>
        </section>

        {/* Latest content */}
        <section aria-labelledby="content-heading" className="mt-18">
          <SectionHead id="content-heading" title="Latest GTA 6 content" />
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-7 lg:grid-cols-4">
            {latestContent.map((c) => (
              <Link key={c.href} href={c.href} className="group grid content-start gap-2">
                <span className="relative block aspect-video w-full overflow-hidden bg-surface">
                  <PhotoOrArt src={c.image} seed={c.title} alt={c.alt} sizes="(max-width: 1024px) 50vw, 264px" />
                </span>
                <span className="eyebrow-sm text-accent-deep">{c.label}</span>
                <span className="text-[16px] font-semibold leading-[1.3] tracking-[-0.02em] group-hover:text-accent-deep">
                  {c.title}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Launch status. This was a live countdown; the game has been out
            since launch day, and a countdown stuck on "-- Days -- Hours" in the
            server HTML read as a stale page. */}
        <AdBreak />

        <section aria-labelledby="status-heading" className="mt-18">
          <div className="rule-top flex flex-wrap items-baseline justify-between gap-6">
            <h2 id="status-heading" className="eyebrow">
              Launch status
            </h2>
            <p className="text-[13px] leading-none text-muted">
              Out now · PS5 &amp; Xbox Series X|S
            </p>
          </div>
          <p className="mt-6 text-3xl font-semibold tracking-[-0.03em] text-accent">
            Out now since {gameFacts.releaseDateLabel}
          </p>
          {latestArticles[0] && (
            <p className="mt-3 text-[15px] text-muted">
              Latest update:{" "}
              <Link
                href={`/news/${latestArticles[0].slug}`}
                className="font-semibold text-foreground underline-offset-4 hover:underline"
              >
                {latestArticles[0].title}
              </Link>{" "}
              ({latestArticles[0].dateLabel})
            </p>
          )}
        </section>

        {/* Quick facts */}
        <section aria-labelledby="facts-heading" className="mt-16">
          <div className="rule-soft">
            <h2 id="facts-heading" className="eyebrow text-muted">
              Quick facts
            </h2>
          </div>
          <dl className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-x-10 gap-y-7 pt-7">
            {quickFacts.map((f) => (
              <div key={f.label}>
                <dt className="text-xs uppercase leading-none tracking-[0.1em] text-muted">
                  {f.label}
                </dt>
                <dd className="mt-2.5 text-xl font-semibold leading-[1.25] tracking-[-0.02em]">
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Overview */}
        <AdBreak />

        <section className="mt-22 max-w-[680px]">
          <h2 className="text-[32px] font-semibold leading-[1.15] tracking-[-0.03em]">
            What is GTA VI?
          </h2>
          <p className="serif mt-6 text-xl leading-[1.68] text-body">
            Grand Theft Auto VI is the latest entry in Rockstar Games&rsquo;
            record-breaking open-world series — and the first mainline game since
            Grand Theft Auto V in 2013. It returns to a modern, reimagined Vice
            City within the fictional state of Leonida.
          </p>
          <p className="serif mt-5.5 text-xl leading-[1.68] text-body">
            For the first time the series follows two playable protagonists,
            Lucia and Jason, in a story Rockstar describes as a modern
            Bonnie-and-Clyde tale. GTA VI launched on PlayStation 5 and Xbox
            Series X|S on {gameFacts.releaseDateLabel}.
          </p>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-heading" className="mt-22">
          <SectionHead
            id="faq-heading"
            title="Common questions"
            href="/faq"
            linkLabel="Full FAQ"
          />
          <FaqGrid items={faqs.slice(0, 4)} className="mt-6" />
        </section>
      </div>
    </>
  );
}
