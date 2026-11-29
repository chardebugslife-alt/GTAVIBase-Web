import type { Metadata } from "next";
import Link from "next/link";
import { AdRails } from "@/components/AdRails";
import { AdBreak } from "@/components/AdUnit";
import { FaqGrid } from "@/components/FaqGrid";
import { PageFigure } from "@/components/PageFigure";
import { JsonLd } from "@/components/JsonLd";
import { RelatedLinks } from "@/components/RelatedLinks";
import { pageMetadata, breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "GTA 6 Weapons Guide: Classes, Ammo, Carry Limit and Unique Variants",
  description:
    "Everything we know about weapons in GTA 6: weapon classes, ammo types, how many guns you can carry, where to buy them, unique variants, swimming and dual-wield rules.",
  path: "/weapons",
});

const classes = [
  { name: "Handguns", role: "Sidearms for close and mid range. Quick to draw and easy to carry concealed." },
  { name: "SMGs", role: "High fire rate at short range. Good for fast, messy fights." },
  { name: "Shotguns", role: "Heavy damage up close that falls off quickly with distance." },
  { name: "Assault Rifles", role: "All-round long guns that work at most ranges." },
  { name: "Tactical Rifles", role: "Rifle-class weapons built for accuracy and control." },
  { name: "LMGs", role: "Big magazines and sustained fire, at the cost of handling." },
  { name: "Sniper Rifles", role: "Long-range precision weapons for picking targets from a distance." },
  { name: "Launchers", role: "Rocket-based weapons for vehicles, groups and big explosions." },
  { name: "Throwables", role: "Grenades and other thrown explosives." },
  { name: "Melee", role: "Knives and other close-quarters weapons, plus your fists." },
];

const ammo = [
  { name: "Pistol", note: "Handguns and compatible sidearms." },
  { name: "Shotgun", note: "Shells for shotguns." },
  { name: "Heavy", note: "Larger rounds for rifles and heavier weapons." },
  { name: "Spear", note: "A dedicated type for spear weapons." },
  { name: "Rockets", note: "Ammunition for launchers." },
];

const facts = [
  {
    title: "Carry limit",
    body: "You can carry two concealed handguns and two long guns at once, in the style of Red Dead Redemption 2.",
  },
  {
    title: "Where to buy",
    body: "Ammu-Nation sells most weapons. You can also find them out in the world, and some are tied to missions and activities.",
  },
  {
    title: "Unique variants",
    body: "Special one-off versions of weapons are marked with a yellow gun icon in the world and a yellow name in the Loadout and Weapons Locker. They can't be modified, and once you collect one it's unlocked for both Jason and Lucia.",
  },
  {
    title: "Swimming",
    body: "You can fire weapons while swimming.",
  },
  {
    title: "Dual-wielding",
    body: "Dual-wielding is not returning in GTA VI.",
  },
  {
    title: "Customization",
    body: "Weapon customization is not confirmed. Some weapons show a modifiable state in reports, but we're waiting on the full game.",
  },
  {
    title: "Healing items",
    body: "Zombix and the EpiPen are the healing items spotted so far.",
  },
];

const faqs = [
  {
    question: "How many weapons can you carry in GTA 6?",
    answer:
      "Two concealed handguns and two long guns, similar to Red Dead Redemption 2.",
  },
  {
    question: "Where do you buy weapons in GTA 6?",
    answer:
      "Ammu-Nation sells most weapons. Others are found in the world or tied to missions and activities.",
  },
  {
    question: "What are unique weapon variants in GTA 6?",
    answer:
      "They are special one-off versions of weapons, shown with a yellow gun icon in the world and a yellow name in the Loadout and Weapons Locker. They can't be modified, and collecting one unlocks it for both Jason and Lucia.",
  },
  {
    question: "Can you dual-wield in GTA 6?",
    answer: "No. Dual-wielding is not returning in GTA VI.",
  },
  {
    question: "Can you shoot while swimming in GTA 6?",
    answer: "Yes, weapons can be fired while swimming.",
  },
  {
    question: "Is there weapon customization in GTA 6?",
    answer:
      "It isn't confirmed. Unique variants can't be modified, and we'll update this guide once the full game confirms how modifications work.",
  },
];

export default function WeaponsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Weapons", path: "/weapons" },
        ])}
      />
      <JsonLd data={faqPageJsonLd(faqs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "GTA 6 Weapons Guide",
          about: "Weapons, ammo and gunplay rules in Grand Theft Auto VI",
        }}
      />
      <div className="relative mx-auto max-w-5xl px-4 py-12 sm:px-5 sm:py-16">
        <AdRails />
        <header>
          <p className="text-sm uppercase tracking-wider text-teal">GTA VI Guide</p>
          <h1 className="mt-2 font-display text-4xl sm:text-6xl">
            <span className="gradient-text">Weapons Guide</span>
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            A quick guide to guns and gear in Grand Theft Auto VI: the weapon
            classes, ammo types, how many weapons you can carry, where to buy them
            and the rules that change how gunfights play out in Leonida.
          </p>
          <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-2 text-sm">
            {[
              ["#classes", "Weapon classes"],
              ["#ammo", "Ammo types"],
              ["#rules", "Key rules"],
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

        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          <PageFigure
            name="vi/lucia_caminos_02.webp"
            alt="Official GTA VI artwork of Lucia Caminos"
            caption="Lucia"
            priority
            className="!aspect-[4/3]"
          />
          <PageFigure
            name="vi/jason_duval_02.webp"
            alt="Official GTA VI artwork of Jason Duval"
            caption="Jason"
            priority
            className="!aspect-[4/3]"
          />
        </div>

        <section id="classes" aria-labelledby="classes-heading" className="mt-14 scroll-mt-24">
          <h2 id="classes-heading" className="font-display text-2xl sm:text-3xl">
            Weapon classes
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted">
            GTA VI sorts its weapons into ten classes. Here is what each one is
            generally used for.
          </p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {classes.map((c) => (
              <li key={c.name} className="border border-line bg-surface p-4">
                <h3 className="font-semibold text-foreground">{c.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{c.role}</p>
              </li>
            ))}
          </ul>
        </section>

        <AdBreak />

        <section id="ammo" aria-labelledby="ammo-heading" className="mt-14 scroll-mt-24">
          <h2 id="ammo-heading" className="font-display text-2xl sm:text-3xl">
            Ammo types
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {ammo.map((a) => (
              <li key={a.name} className="border border-line bg-surface p-4">
                <h3 className="font-semibold text-foreground">{a.name}</h3>
                <p className="mt-2 text-sm text-muted">{a.note}</p>
              </li>
            ))}
          </ul>
        </section>

        <PageFigure
          name="vi/vice_city_08.webp"
          alt="Official GTA VI screenshot of Vice City"
          caption="Vice City"
          className="mt-14"
        />

        <section id="rules" aria-labelledby="rules-heading" className="mt-10 scroll-mt-24">
          <h2 id="rules-heading" className="font-display text-2xl sm:text-3xl">
            Key weapon rules
          </h2>
          <dl className="mt-5 grid gap-3 sm:grid-cols-2">
            {facts.map((f) => (
              <div key={f.title} className="border border-line bg-surface p-5">
                <dt className="text-xs uppercase tracking-wider text-teal">{f.title}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">{f.body}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted">
            Looking for a way to afford a loadout? See our{" "}
            <Link href="/money" className="font-semibold text-pink hover:underline">
              money methods guide
            </Link>
            , and for the cars you&rsquo;ll be shooting from, the{" "}
            <Link href="/vehicles" className="font-semibold text-pink hover:underline">
              vehicle database
            </Link>
            .
          </p>
        </section>

        <section id="faq" aria-labelledby="faq-heading" className="mt-14 scroll-mt-24">
          <h2 id="faq-heading" className="font-display text-2xl sm:text-3xl">
            Weapons FAQ
          </h2>
          <FaqGrid items={faqs} className="mt-5" />
        </section>
      </div>
      <RelatedLinks current="missions" className="mx-auto max-w-5xl px-4 sm:px-5" />
    </>
  );
}
