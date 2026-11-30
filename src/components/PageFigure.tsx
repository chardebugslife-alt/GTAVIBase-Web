import { GeneratedArt } from "@/components/GeneratedArt";

/** Wide official-artwork banner used to break up long guide pages. `name` is
 *  a key in our media bucket, e.g. "vi/port_gellhorn_01.webp". */
export function PageFigure({
  name,
  alt,
  caption,
  priority: _priority = false,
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
      <GeneratedArt seed={name} alt={alt} />
      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-4 pb-3 pt-10 text-sm font-semibold text-white">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
