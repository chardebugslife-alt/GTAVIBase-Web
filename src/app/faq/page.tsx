import type { Metadata } from "next";
import { AdRails } from "@/components/AdRails";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { FaqGrid } from "@/components/FaqGrid";
import { AdBreak } from "@/components/AdUnit";
import { RelatedLinks } from "@/components/RelatedLinks";
import { pageMetadata, breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo";
import { faqs, editionFaqs } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "GTA 6 FAQ: Release Date, Price & Platforms",
  description:
    "Answers to the most common Grand Theft Auto VI questions: release date, price, Standard vs Ultimate editions, platforms, setting, characters and developer — concise, confirmed and up to date.",
  path: "/faq",
});

const allFaqs = [...faqs, ...editionFaqs];
const half = Math.ceil(allFaqs.length / 2);

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])}
      />
      <JsonLd data={faqPageJsonLd(allFaqs)} />

      <article className="relative mx-auto max-w-4xl px-5 py-16">
        <AdRails />
        <header>
          <p className="text-sm uppercase tracking-wider text-teal">
            GTA VI Guide
          </p>
          <h1 className="mt-2 font-display text-5xl sm:text-6xl">
            <span className="gradient-text">FAQ</span>
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Quick, confirmed answers to the questions people ask most about
            Grand Theft Auto VI. Looking for how-to answers such as making money,
            collectibles or saves? See our{" "}
            <Link href="/guides" className="font-semibold text-pink hover:underline">
              GTA 6 guides and how-to hub
            </Link>
            .
          </p>
        </header>

        <FaqGrid items={allFaqs.slice(0, half)} heading="h2" className="mt-12" />
        <AdBreak />
        <FaqGrid items={allFaqs.slice(half)} heading="h2" />
      </article>
      <RelatedLinks current="faq" className="mx-auto max-w-4xl px-5" />
    </>
  );
}
