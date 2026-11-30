import type { Metadata } from "next";
import Link from "next/link";
import { AdRails } from "@/components/AdRails";
import { JsonLd } from "@/components/JsonLd";
import { VehiclePicker } from "@/components/VehiclePicker";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "GTA 6 Vehicle Picker: Find the Best Car for Your Playstyle",
  description:
    "Weight speed, acceleration, handling, off-road and toughness, then see which GTA 6 vehicles score highest. A free interactive tool built on our vehicle database.",
  path: "/vehicles/picker",
});

export default function PickerPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Vehicles", path: "/vehicles" },
          { name: "Vehicle picker", path: "/vehicles/picker" },
        ])}
      />
      <AdRails />
      <article className="mx-auto max-w-3xl px-5 py-12">
        <p className="eyebrow text-muted">Tool</p>
        <h1 className="font-display text-4xl sm:text-5xl">GTA 6 vehicle picker</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          Different jobs want different cars. A getaway needs acceleration, a
          heist run needs a body that survives, and a trip into the swamp needs
          off-road grip. Set how much each stat matters to you, or start from a
          preset, and the list re-ranks instantly. It scores each vehicle on a
          weighted average of only the stats we have for it, and hides vehicles
          that are missing most of the stats you care about, so a blank never
          counts as a zero.
        </p>
        <div className="mt-10">
          <VehiclePicker />
        </div>
        <section className="mt-14 max-w-3xl text-muted">
          <h2 className="font-display text-2xl text-foreground">How the score works</h2>
          <p className="mt-3 leading-relaxed">
            Every rating is on a 0 to 10 scale from our{" "}
            <Link href="/vehicles" className="text-pink hover:underline">
              vehicle database
            </Link>
            . The score is the average of the rated stats, each multiplied by the
            weight you gave it. Ratings are community-style estimates, not
            numbers Rockstar has published, so treat close scores as a tie and
            use the database&rsquo;s compare tray to see two or three side by
            side.
          </p>
        </section>
      </article>
    </>
  );
}
