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
  client: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-9415157129477235",
  // Display ad units created in the ca-pub-9415157129477235 account. Slot ids
  // belong to the account that created them: if the publisher id changes,
  // create new units and replace these. Env vars override; an empty slot
  // renders nothing.
  slots: {
    // "GTAVIBase banner": top-of-page, above-footer and between-section
    // banners.
    horizontal: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HORIZONTAL || "1419844982",
    // "GTAVIBase sidebar": the 160px rails beside the content on wide screens.
    sidebar: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR || "7551331035",
    // "GTAVIBase in-article": a responsive display unit inside article
    // bodies. Created as a display ad, not an In-article (fluid) ad, so it is
    // rendered with data-ad-format="auto".
    inArticle: process.env.NEXT_PUBLIC_ADSENSE_SLOT_IN_ARTICLE || "3503082848",
  },
} as const;

/**
 * The AdSense loader script and site-verification meta tag. Active whenever a
 * publisher id is configured: AdSense needs the loader on the site while it
 * reviews it, and Auto ads (if switched on in the dashboard) run through it.
 */
export const adsEnabled = adsConfig.client.length > 0;

/**
 * Whether the hand-placed ad units (<ins> slots) render.
 *
 * On since the site was approved (December 2026). Before approval every unit
 * was an empty bordered "Advertisement" box, which counted against the site
 * in review, so this stays separate from `adsEnabled`: the loader and
 * verification tag can run while units are off. Set
 * NEXT_PUBLIC_ADSENSE_UNITS=off to hide them again (for example while a new
 * account or site is under review).
 */
export const adUnitsEnabled =
  adsEnabled && process.env.NEXT_PUBLIC_ADSENSE_UNITS !== "off";

/**
 * Whether units marked `lazy` (the evenly spaced phone banners) wait until
 * they are about a screen from view before requesting an ad.
 *
 * Off (December 2026): every unit is requested when the page loads, which is
 * how AdSense documents its ad code. AdSense policy neither allows nor rules
 * out deferring the request by hand, so the site does not do it. The cost is
 * up front: a long page on a phone (the weapons database carries about 50
 * banners) asks for all of its ads at once. Set to true to defer them again.
 */
export const lazyAdsEnabled = false;

/**
 * Pages that never carry ad units, even after approval: policy, contact and
 * trust pages exist for readers and reviewers, not for inventory.
 */
export const adFreeRoutes = ["/about", "/contact", "/privacy", "/terms"];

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
