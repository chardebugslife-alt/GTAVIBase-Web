import Image from "next/image";
import { GeneratedArt } from "@/components/GeneratedArt";
import { mediaThumb } from "@/lib/media";

/**
 * A real picture wherever one exists: our own screenshots under /images,
 * official artwork from the media bucket (as its small local thumbnail), and
 * YouTube thumbnails of our own videos. Decorative generated art is only the
 * fallback for a card with no image at all.
 *
 * `unoptimized` because every source is already sized for a card: it skips
 * the /_next/image hop, which on this deployment only redirects to the file.
 */
export function PhotoOrArt({
  src,
  seed,
  alt = "",
  sizes,
  className = "object-cover",
}: {
  src: string;
  seed: string;
  alt?: string;
  sizes: string;
  className?: string;
}) {
  const image = mediaThumb(src);
  if (image.startsWith("/images/") || image.startsWith("https://i.ytimg.com/")) {
    return <Image src={image} alt={alt} fill sizes={sizes} unoptimized className={className} />;
  }
  return <GeneratedArt seed={seed} alt={alt} />;
}
