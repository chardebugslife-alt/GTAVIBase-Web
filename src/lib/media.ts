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

/** Every object key in the bucket that has a local thumbnail. */
const thumbKeys = new Set(Object.values(map));

/**
 * Small local copy of a bucket image for cards and tiles: a 640px WebP in
 * `public/images/art`, built by `scripts/make-art-thumbs.sh`.
 *
 * The bucket originals are 1600-2560px and 150-450 KB each, and next/image is
 * served unoptimized on this deployment, so a grid of originals would ship
 * several megabytes. Anything without a thumbnail is returned unchanged.
 */
export function mediaThumb(src: string): string {
  if (!MEDIA_BASE || !src.startsWith(`${MEDIA_BASE}/`)) return src;
  const key = src.slice(MEDIA_BASE.length + 1);
  return thumbKeys.has(key) ? `/images/art/${key.replace(/\//g, "-")}` : src;
}
