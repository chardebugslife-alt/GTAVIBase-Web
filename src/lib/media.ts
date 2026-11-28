import mediaMap from "./media-map.json";

/**
 * Base URL of the public R2 bucket (gtavibase-media) that hosts our copies of
 * the official artwork. Override with NEXT_PUBLIC_MEDIA_BASE; set it to an
 * empty string to fall back to the original Rockstar-hosted URLs.
 */
const MEDIA_BASE = (
  process.env.NEXT_PUBLIC_MEDIA_BASE ?? "https://media.gtavibase.com"
).replace(/\/+$/, "");

const map = mediaMap as Record<string, string>;

/**
 * Maps an original artwork URL to its copy in our bucket. `media-map.json`
 * (original URL -> object key) is generated alongside the upload, and the same
 * keys are what `scripts/upload-media.sh` writes to R2.
 */
/** URL for an object we upload directly to the bucket (no Rockstar original). */
export function mediaKey(key: string): string {
  // Site-relative paths (files in /public) pass through untouched.
  if (key.startsWith("/")) return key;
  return `${MEDIA_BASE}/${key}`;
}

export function media(originalUrl: string): string {
  const key = map[originalUrl];
  return MEDIA_BASE && key ? `${MEDIA_BASE}/${key}` : originalUrl;
}
