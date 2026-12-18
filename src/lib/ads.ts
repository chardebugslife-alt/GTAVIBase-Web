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
  // Slot ids belong to the publisher account that created them. The old
  // account's units (6000193210, 6989182112) cannot serve under the new
  // publisher id, so there are no defaults: create units in the new account
  // and set these env vars before switching NEXT_PUBLIC_ADSENSE_UNITS on.
  // An empty slot renders nothing. Auto ads need no slot ids.
  slots: {
    // Responsive display unit for the top-of-page and above-footer banners.
    horizontal: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HORIZONTAL ?? "",
    // Tall vertical units for the side of the page.
    sidebar: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR ?? "",
    // Fluid "in-article" units that blend into a content column.
    inArticle: process.env.NEXT_PUBLIC_ADSENSE_SLOT_IN_ARTICLE ?? "",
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
 * Kept separate from `adsEnabled` because an ad unit cannot fill until the
 * site is approved. Before that, every unit is an empty bordered
 * "Advertisement" box with reserved height: a banner above and below every
 * page, two 600px side rails and breaks between sections. A reviewer sees
 * more empty ad frames than content on short pages, which matches AdSense's
 * "ads on screens without publisher content" and "low value content" reasons.
 *
 * Leave this off while the site is under review. Once AdSense approves the
 * site, set NEXT_PUBLIC_ADSENSE_UNITS=on and redeploy.
 */
export const adUnitsEnabled =
  adsEnabled && process.env.NEXT_PUBLIC_ADSENSE_UNITS === "on";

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
