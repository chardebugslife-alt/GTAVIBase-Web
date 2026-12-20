import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { ReadingProgress } from "@/components/ReadingProgress";
import { Analytics } from "@/components/Analytics";
import { CopyGuard } from "@/components/CopyGuard";
import { PageBanner } from "@/components/AdUnit";
import { InContentAds } from "@/components/InContentAds";
import { adsConfig, adsEnabled } from "@/lib/ads";
import { consentDefaultScript } from "@/lib/consent";
import { siteConfig, absoluteUrl, sameAsProfiles } from "@/lib/site";

// Both typefaces are our own files (src/fonts), not next/font/google, so neither
// visitors nor the build depend on Google's servers. Both are variable, so
// weights come from the axis rather than separate files. The fallbacks are the
// resized system fonts defined in globals.css.

// Instrument Sans carries headings and UI.
const instrument = localFont({
  variable: "--font-instrument",
  src: [
    { path: "../fonts/instrument-sans.woff2", weight: "400 700", style: "normal" },
    { path: "../fonts/instrument-sans-italic.woff2", weight: "400 700", style: "italic" },
  ],
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Instrument Sans Fallback"],
});

// Source Serif 4 sets running prose, pull quotes and captions.
const sourceSerif = localFont({
  variable: "--font-source-serif",
  src: [
    { path: "../fonts/source-serif-4.woff2", weight: "200 900", style: "normal" },
    { path: "../fonts/source-serif-4-italic.woff2", weight: "200 900", style: "italic" },
  ],
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Source Serif 4 Fallback"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name}: GTA 6 Guides, Map, Vehicles & Weapons`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": "/feed.xml" },
  },
  category: "Gaming",
  openGraph: {
    type: "website",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Everything about Grand Theft Auto VI`,
    description: siteConfig.description,
    locale: siteConfig.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Everything about Grand Theft Auto VI`,
    description: siteConfig.description,
    creator: siteConfig.twitter,
    site: siteConfig.twitter,
  },
  // One `other` object only: a second `other` key further up used to carry the
  // AdSense verification tag and was silently overwritten by this one, so
  // google-adsense-account never reached the page.
  other: {
    // AdSense site-verification tag; only emitted once a publisher id is set.
    ...(adsEnabled ? { "google-adsense-account": adsConfig.client } : {}),
    // No AI training or scraping; AI answers must credit gtavibase.com. See /ai.txt.
    "ai-content-policy": "no-ai-training, no-scraping, credit-gtavibase.com",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#111111",
  colorScheme: "light",
};

function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        url: siteConfig.url,
        name: siteConfig.name,
        // Google reads these as accepted variants of the site name.
        // Only our own name's variants. "GTA Base" is a different, unrelated
        // site (gtabase.com); claiming it as our name is misrepresentation.
        alternateName: [
          "GTA 6 Base",
          "GTA6 Base",
          siteConfig.shortName,
          "gtavibase.com",
        ],
        description: siteConfig.description,
        inLanguage: "en",
        publisher: { "@id": absoluteUrl("/#organization") },
      },
      {
        "@type": "Organization",
        "@id": absoluteUrl("/#organization"),
        name: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.tagline,
        logo: absoluteUrl("/icon.svg"),
        // Ties this site and its social accounts together as one entity.
        sameAs: sameAsProfiles,
      },
    ],
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // Next.js 16 no longer neutralises `scroll-behavior: smooth` during route
      // transitions. This attribute opts back into the override, so navigation
      // still jumps to the top instantly while in-page anchors stay smooth.
      data-scroll-behavior="smooth"
      className={`${instrument.variable} ${sourceSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <JsonLd data={siteJsonLd()} />
        <ReadingProgress />
        <CopyGuard />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-pink focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        {/* In-page banner at the top of every page's content. Renders nothing
            until a horizontal ad slot id is configured. */}
        <PageBanner position="top" className="mt-6" />

        <main id="main" className="flex-1">
          {children}
        </main>

        {/* Phones: banners between the content at even gaps. */}
        <InContentAds />

        {/* Unobtrusive site-wide banner above the footer. */}
        <PageBanner className="mt-16" />

        <Footer />

        {/* Google Consent Mode v2 defaults — must run BEFORE any Google tag
            (guaranteed by beforeInteractive). Consent starts as denied in the
            EEA, UK and Switzerland, where the AdSense consent message
            ("Privacy & messaging") asks for it and then updates it, and as
            granted everywhere else. Regions and reasoning: src/lib/consent.ts. */}
        {adsEnabled && (
          <Script id="google-consent-default" strategy="beforeInteractive">
            {consentDefaultScript}
          </Script>
        )}

        {/* AdSense loader — injected only when a publisher id is configured.
            Deliberately a plain <script> rather than next/script: every
            next/script strategy except `beforeInteractive` is injected
            client-side, and even `beforeInteractive` ships as a
            `self.__next_s.push(...)` bootstrap call rather than a real tag. The
            result either way is that the server-rendered HTML contains no
            <script src="...adsbygoogle..."> for AdSense's verification crawler
            to find. React 19 hoists a plain async script into <head>, so the
            literal tag Google looks for is present in the initial HTML. */}
        {adsEnabled && (
          <script
            async
            crossOrigin="anonymous"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsConfig.client}`}
          />
        )}
        <Analytics />
        {/* Google Funding Choices (consent message). The inline script creates
            the "googlefcPresent" iframe Google uses to detect the message. */}
        {adsEnabled && (
          <>
            <script
              async
              src={`https://fundingchoicesmessages.google.com/i/${adsConfig.client.replace("ca-", "")}?ers=1`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `(function(){function s(){if(!window.frames['googlefcPresent']){if(document.body){var i=document.createElement('iframe');i.style='width:0;height:0;border:none;z-index:-1000;left:-1000px;top:-1000px;';i.style.display='none';i.name='googlefcPresent';document.body.appendChild(i);}else{setTimeout(s,0);}}}s();})();`,
              }}
            />
            {/* The ad-blocking recovery snippet is generated per AdSense account
                (Privacy & messaging -> Ad blocking recovery) and carries that
                account's signed URLs. The old account's copy was removed when
                the site moved to ca-pub-9415157129477235; to bring the message
                back, save the new account's snippet as public/fc-adblock.js
                and load it here with <script async src="/fc-adblock.js" />. */}
          </>
        )}
      </body>
    </html>
  );
}
