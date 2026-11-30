import Image from "next/image";
import { GeneratedArt } from "@/components/GeneratedArt";

/** Our own screenshots live under /images; anything else gets generated art. */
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
  if (src.startsWith("/images/")) {
    return <Image src={src} alt={alt} fill sizes={sizes} className={className} />;
  }
  return <GeneratedArt seed={seed} alt={alt} />;
}
