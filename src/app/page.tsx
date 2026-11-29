import { AdRails } from "@/components/AdRails";
import { Fragment } from "react";
import Link from "next/link";
import { FaqGrid } from "@/components/FaqGrid";
import Image from "next/image";
import { Countdown } from "@/components/Countdown";
import { JsonLd } from "@/components/JsonLd";
import { videoGameJsonLd, videoObjectJsonLd } from "@/lib/seo";
import { gameFacts } from "@/lib/site";
import { blogPosts } from "@/lib/blog";
import { itemLocations } from "@/lib/locations";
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

const categoryBySlug = Object.fromEntries(
  communityCategories.map((c) => [c.slug, c]),
);

/** Two large feature cards under the hero heading, side by side. */
const featureCards = [
  { href: "/map", title: "Map", blurb: "Explore the interactive map of Leonida.", image: places[1].image, alt: places[1].imageAlt },
  { href: "/money", title: "Money Methods", blurb: "The fastest ways to earn cash.", image: "/images/money-methods.webp", alt: "Jason in a black tank top and cap with a duffel bag, next to a $9,999,999 balance and four +$1,000,000 payouts" },
];

/** 16:9 image tiles linking to each section (gtabase-style category grid). */
const tiles = [
  { href: "/map", title: "Map", image: places[2].image, alt: places[2].imageAlt },
  { href: "/money", title: "Money Methods", image: "/images/money-van-duplication-step-6.webp", alt: "GTA 6 character carrying two bags of cash with the balance doubled to $57,600" },
  { href: "/missions", title: "Missions", image: vehicleRoundup[5].image, alt: vehicleRoundup[5].imageAlt },
  { href: "/strangers-and-freaks", title: "Strangers & Freaks", image: mediaKey("vi/port_gellhorn_01.webp"), alt: "Official GTA VI screenshot of Port Gellhorn" },
  { href: "/weapons", title: "Weapons", image: mediaKey("vi/lucia_caminos_02.webp"), alt: "Official GTA VI artwork of Lucia Caminos" },
  { href: "/vehicles", title: "Vehicles", image: "/images/vehicles/pegassi-tempesta.webp", alt: "Pegassi Tempesta supercar in GTA 6" },
  { href: "/characters", title: "Characters", image: characters[0].image, alt: characters[0].imageAlt },
  { href: "/easter-eggs", title: "Easter Eggs", image: places[3].image, alt: places[3].imageAlt },
  { href: "/locations", title: "Item Locations", image: places[5].image, alt: places[5].imageAlt },
  { href: "/trailers", title: "Trailers", image: trailers[1].thumbnail, alt: `${trailers[1].title} official still` },
  { href: "/editions", title: "Editions & Price", image: editions[0].image, alt: `${editions[0].name} artwork` },
  { href: "/release-date", title: "Release Date", image: trailers[0].thumbnail, alt: `${trailers[0].title} official still` },
  { href: "/cheats", title: "Cheats", image: vehicleRoundup[6].image, alt: vehicleRoundup[6].imageAlt },
  { href: "/guides", title: "Guides & How-To", image: "/images/how-to-repair-vehicle-thumb.webp", alt: "Repairing a damaged vehicle in GTA 6 with the Scooter Bros app" },
];

/** Latest articles: news, newest first. */
const latestArticles = [...news]
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, 10);

/** Mixed "latest content" cards from guides, blog and community. */
const latestContent = [
  ...itemLocations.map((l) => ({
    href: `/locations/${l.slug}`,
    title: l.name + " location",
    label: "Item location",
    date: l.updated,
    image: `https://i.ytimg.com/vi/${l.youtubeId}/hqdefault.jpg`,
    remote: true,
  })),
  ...blogPosts.map((p) => ({
    href: `/blog/${p.slug}`,
    title: p.title,
    label: "Blog",
    date: p.date,
    image: places[0].image,
    remote: false,
  })),
  ...community.map((p) => ({
    href: `/community/${p.slug}`,
    title: p.title,
    label: categoryBySlug[p.category].label,
    date: p.date,
    image: places[2].image,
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
              <Image
                src={c.image}
                alt={c.alt}
                fill
                sizes="(max-width: 640px) 100vw, 532px"
                className="object-cover opacity-80 transition-opacity group-hover:opacity-100"
              />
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
          <SectionHead id="explore-heading" title="GTA 6 hub" href="/guides" linkLabel="All guides" />
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {tiles.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                className="group relative block aspect-video overflow-hidden bg-black"
              >
                <Image
                  src={t.image}
                  alt={t.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 264px"
                  className="object-cover opacity-75 transition-opacity group-hover:opacity-100"
                />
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
                  <Image src={a.image} alt={a.imageAlt} fill sizes="160px" className="object-cover" />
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
              <Link key={c.href} href={c.href} className="group grid gap-2">
                <span className="relative block aspect-video w-full overflow-hidden bg-surface">
                  {c.remote ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={c.image} alt={c.title} loading="lazy" className="h-full w-full object-cover" />
                  ) : (
                    <Image src={c.image} alt="" fill sizes="264px" className="object-cover" />
                  )}
                </span>
                <span className="eyebrow-sm text-accent-deep">{c.label}</span>
                <span className="text-[16px] font-semibold leading-[1.3] tracking-[-0.02em] group-hover:text-accent-deep">
                  {c.title}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Countdown */}
        <AdBreak />

        <section aria-labelledby="countdown-heading" className="mt-18">
          <div className="rule-top flex flex-wrap items-baseline justify-between gap-6">
            <h2 id="countdown-heading" className="eyebrow">
              Launch status
            </h2>
            <p className="text-[13px] leading-none text-muted">
              Out now · PS5 &amp; Xbox Series X|S
            </p>
          </div>
          <div className="mt-6">
            <Countdown
              target={`${gameFacts.releaseDate}T00:00:00`}
              label={gameFacts.releaseDateLabel}
            />
          </div>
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
            Grand Theft Auto VI is the next entry in Rockstar Games&rsquo;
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
