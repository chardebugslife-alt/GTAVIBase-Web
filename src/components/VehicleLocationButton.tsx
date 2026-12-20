"use client";

import { useEffect, useRef, useState } from "react";
import { SiteImage } from "@/components/SiteImage";

/** "Location" button that opens a dialog with the vehicle's location screenshot. */
export function VehicleLocationButton({
  name,
  images,
}: {
  name: string;
  images: { src: string; alt: string }[];
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="mt-2 w-full border border-line bg-surface px-3 py-2 text-sm font-semibold text-secondary transition-colors hover:border-accent"
      >
        Location
      </button>
      <dialog
        ref={ref}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === ref.current && setOpen(false)}
        aria-label={`${name} location`}
        className="m-auto w-[min(92vw,960px)] border border-line bg-background p-0 text-foreground backdrop:bg-black/70"
      >
        {open && (
          <div className="p-3 sm:p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 className="font-display text-xl">{name} location</h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="border border-line px-3 py-1 text-sm hover:border-accent"
              >
                Close
              </button>
            </div>
            <div className="grid gap-3">
              {images.map((img) => (
                <SiteImage
                  key={img.src}
                  src={img.src}
                  alt={img.alt}
                  width={2000}
                  height={1133}
                  sizes="(min-width: 1024px) 920px, 92vw"
                  className="h-auto w-full"
                />
              ))}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
