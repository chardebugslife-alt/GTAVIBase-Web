/**
 * Google AdSense configuration. All values come from public env vars so ads can
 * be toggled per-environment without code changes. When `client` is empty the
 * whole ad system stays inert — no script is loaded and no <ins> slots render,
 * so local/dev builds show a clean, ad-free site by default.
 *
 * The publisher ("client") id looks like `ca-pub-1234567890123456`.
 * Each slot id is the numeric id AdSense generates for an individual ad unit.
 */
export const adsConfig = {
  // Public AdSense publisher id. Hardcoded as the default so ads/verification
  // work on every deploy without env config; override with the env var if needed.
  client: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-5492282313844711",
  slots: {
    // "GTAVIBase banner" responsive display unit, used for the top-of-page and
    // above-footer banners. Hardcoded default so every deploy serves it.
    horizontal: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HORIZONTAL || "6000193210",
    // Tall vertical units for the side of the page.
    sidebar: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR || "6989182112",
    // Fluid "in-article" units that blend into a content column.
    inArticle: process.env.NEXT_PUBLIC_ADSENSE_SLOT_IN_ARTICLE ?? "",
  },
} as const;

/** Ads are only active once a publisher id is configured. */
export const adsEnabled = adsConfig.client.length > 0;

/**
 * Whether a Google-certified Consent Management Platform is live.
 *
 * Google requires one for EEA/UK traffic, and it is enabled in the AdSense
 * dashboard (Privacy & messaging → GDPR) rather than in code — the message is
 * delivered through the AdSense tag we already load, so there is nothing to
 * install here. What this flag does is keep the *site* honest about it: the
 * privacy policy's description of the consent message and the footer's
 * "Privacy settings" link are both gated on it, so they appear only once the
 * message they describe actually exists.
 *
 * Flip `NEXT_PUBLIC_CMP_ENABLED` to "true" once the GDPR message is publishing
 * in AdSense. Until then the policy describes what the site really does.
 */
export const cmpEnabled = process.env.NEXT_PUBLIC_CMP_ENABLED === "true";
