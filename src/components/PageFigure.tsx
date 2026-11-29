import Image from "next/image";
import { mediaKey } from "@/lib/media";

/** Wide official-artwork banner used to break up long guide pages. `name` is
 *  a key in our media bucket, e.g. "vi/port_gellhorn_01.webp". */
export function PageFigure({
  name,
  alt,
  caption,
  priority = false,
  className = "",
}: {
  name: string;
  alt: string;
  caption?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure className={`relative aspect-[21/9] w-full overflow-hidden bg-black ${className}`}>
      <Image
        src={mediaKey(name)}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 1024px) 100vw, 1024px"
        className="object-cover"
      />
      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-4 pb-3 pt-10 text-sm font-semibold text-white">
          {caption}
        </figcaption>
      )}
      <span className="absolute right-0 top-0 bg-black/60 px-2 py-1 text-[10px] text-muted">
        &copy; Rockstar Games
      </span>
    </figure>
  );
}
