/**
 * Google Consent Mode v2 defaults.
 *
 * Consent starts as "denied" only where the consent message is shown: the EEA,
 * the UK and Switzerland. Everywhere else it starts as "granted", because those
 * visitors never see a message and so could never change a "denied" default.
 * Google's guidance is to target the default and the message at the same
 * regions: https://support.google.com/tagassistant/answer/12005833
 *
 * The privacy policy (src/app/privacy/page.tsx) describes this split. Change
 * the two together.
 */

/** ISO 3166 codes of the places where consent is asked for first. */
export const CONSENT_REQUIRED_REGIONS = [
  // European Union
  "AT", "BE", "BG", "CY", "CZ", "DE", "DK", "EE", "ES", "FI", "FR", "GR",
  "HR", "HU", "IE", "IT", "LT", "LU", "LV", "MT", "NL", "PL", "PT", "RO",
  "SE", "SI", "SK",
  // Parts of EU countries that have a country code of their own: Åland and
  // France's outermost regions
  "AX", "GF", "GP", "MF", "MQ", "RE", "YT",
  // Rest of the EEA
  "IS", "LI", "NO",
  // United Kingdom and Switzerland
  "GB", "CH",
] as const;

const signals = (value: "granted" | "denied") => ({
  ad_storage: value,
  ad_user_data: value,
  ad_personalization: value,
  analytics_storage: value,
});

/**
 * Inline script that must run before any Google tag. The regional command wins
 * over the one without a region for visitors it covers. `wait_for_update` gives
 * the consent message 500ms to report a returning visitor's saved choice.
 */
export const consentDefaultScript =
  "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}" +
  `gtag('consent','default',${JSON.stringify(signals("granted"))});` +
  `gtag('consent','default',${JSON.stringify({
    ...signals("denied"),
    region: CONSENT_REQUIRED_REGIONS,
    wait_for_update: 500,
  })});`;
