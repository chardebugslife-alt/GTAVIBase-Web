"use client";

import imageSizes from "@/lib/image-sizes.json";

const table = imageSizes as Record<string, { width: number; sizes: number[] }>;

/** "/images/vehicles/x.webp" at 480 -> "/images/sizes/vehicles-x-480.webp" */
function sizedPath(src: string, width: number) {
  const name = src.replace(/^\/images\//, "").replace(/\.webp$/, "").replace(/\//g, "-");
  return `/images/sizes/${name}-${width}.webp`;
}

type SiteImageProps = {
  /** A WebP of ours under /images. */
  src: string;
  alt: string;
  /** How wide the picture is shown, so the browser can pick the right copy. */
  sizes: string;
  className?: string;
  /** Load straight away: for the main picture at the top of a page. */
  priority?: boolean;
} & ({ width: number; height: number; fill?: never } | { fill: true; width?: never; height?: never });

/**
 * One of our own pictures, offered in several sizes so a phone downloads a
 * small copy instead of the full-size file.
 *
 * Used instead of next/image because nothing resizes images on this deployment
 * (vinext answers /_next/image with a redirect to the original). The copies are
 * made ahead of time by scripts/make-image-sizes.sh. A picture that has not
 * been through the script still works: it is simply served full size.
 *
 * A client component on purpose. Rendered on the server, React adds a preload
 * for every eager picture to the page's data, and links prefetch that data, so
 * opening a hub would download the main picture of each article it links to.
 */
export function SiteImage({ src, alt, sizes, className = "", priority = false, width, height, fill }: SiteImageProps) {
  const entry = table[src];
  const srcSet = entry?.sizes.length
    ? [...entry.sizes.map((w) => `${sizedPath(src, w)} ${w}w`), `${src} ${entry.width}w`].join(", ")
    : undefined;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- see above: next/image cannot resize here
    <img
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={fill ? `absolute inset-0 h-full w-full ${className}` : className}
      // React sets attributes in order and Safari starts fetching as soon as
      // `src` is set, so `src` stays last.
      sizes={srcSet ? sizes : undefined}
      srcSet={srcSet}
      src={src}
    />
  );
}
