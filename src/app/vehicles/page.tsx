import type { Metadata } from "next";
import { SiteImage } from "@/components/SiteImage";
import { vehicleStats, vehiclePhotos } from "@/lib/vehicle-stats";
import { vehicleLocations } from "@/lib/vehicle-locations";
import { VehicleLocationButton } from "@/components/VehicleLocationButton";
import { Fragment } from "react";
import Link from "@/components/SiteLink";
import { AdRails } from "@/components/AdRails";
import { VehicleFilter } from "@/components/VehicleFilter";
import { CompareButton, CompareTray } from "@/components/VehicleCompare";
import { JsonLd } from "@/components/JsonLd";
import { RelatedLinks } from "@/components/RelatedLinks";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import {
  vehicleCategories,
  ultimateEditionRides,
  brandParallels,
} from "@/lib/guide-data";
import { AdBreak } from "@/components/AdUnit";

export const metadata: Metadata = {
  ...pageMetadata({
  title: "GTA 6 Vehicles & Cars List",
  description:
    "Browse every GTA 6 vehicle found so far: supercars, sports cars, SUVs, bikes, boats, helicopters and planes. Compare models and see map locations.",
  path: "/vehicles",
  }),
  keywords: [
    "gta 6 base vehicles",
    "gta 6 vehicles",
    "gta 6 cars",
    "gta 6 car list",
    "gta vi vehicles",
    "gta6 vehicles",
    "gta 6 planes",
    "gta 6 helicopters",
    "gta 6 supercars",
  ],
};

const slugOf = (n: string) =>
  n.replace(/\(.*?\)/g, "").replace(/'/g, "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function Rating({ label, value }: { label: string; value: number | null }) {
  if (value == null) return null;
  return (
    <div className="flex items-center gap-2 text-xs">
      <dt className="w-16 shrink-0 text-muted">{label}</dt>
      <dd className="flex flex-1 items-center gap-2">
        <span className="h-1.5 flex-1 bg-line">
          <span className="block h-full bg-accent" style={{ width: `${Math.min(value, 10) * 10}%` }} />
        </span>
        <span className="w-7 text-right tabular-nums text-secondary">{value.toFixed(1)}</span>
      </dd>
    </div>
  );
}

export default function VehiclesPage() {
  // Only classes with at least one vehicle card are shown.
  const shown = vehicleCategories.filter((c) =>
    c.models.some((m) => vehicleStats[slugOf(m)]),
  );
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Vehicles", path: "/vehicles" },
        ])}
      />

      <div className="relative mx-auto max-w-5xl px-5 py-16">
        <AdRails />
        {/* Visually hidden: keeps one h1 on the page for search and screen readers. */}
        <h1 className="sr-only">GTA 6 Vehicles</h1>
        <p className="mb-8 border border-line bg-surface p-4 text-sm text-muted">
          Not sure which to pick?{" "}
          <Link href="/vehicles/picker" className="font-semibold text-pink hover:underline">
            Use the vehicle picker
          </Link>{" "}
          to rank cars for a getaway, a heist run or a trip off-road. Want one to
          keep? Here are the{" "}
          <Link href="/how-to/cars-without-trackers" className="font-semibold text-pink hover:underline">
            best cars without trackers
          </Link>
          , where to find the{" "}
          <Link href="/how-to/85-sentinel-location" className="font-semibold text-pink hover:underline">
            &rsquo;85 Sentinel
          </Link>{" "}
          and how to get the{" "}
          <Link href="/how-to/key-cloner" className="font-semibold text-pink hover:underline">
            key cloner
          </Link>
          .
        </p>

        <section aria-labelledby="db-heading">
          <h2 id="db-heading" className="font-display text-3xl">
            Vehicle database by class
          </h2>
          <VehicleFilter
            classes={shown.map((c) => ({
              slug: c.slug,
              label: c.label,
              count: c.models.filter((m) => vehicleStats[slugOf(m)]).length,
            }))}
          />
          <div className="mt-8 space-y-6">
            {shown.map((c, i) => (

              <Fragment key={c.slug}>
                {i > 0 && i % 2 === 0 && <AdBreak />}              <article
                  key={c.slug}
                  id={c.slug}
                  data-vclass={c.slug}
                  className="scroll-mt-24 border border-line bg-surface p-4 sm:p-5"
                >
                  <h3 className="font-display text-xl text-foreground sm:text-2xl">
                    {c.label}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{c.blurb}</p>
                  {(() => {
                    const withCard = c.models.filter((m) => vehicleStats[slugOf(m)]);
                    return (
                      <>
                        {withCard.length > 0 && (
                          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {withCard.map((m) => {
                              const v = vehicleStats[slugOf(m)];
                              return (
                                <li key={m} data-name={m.toLowerCase()} className="border border-line bg-background">
                                  {vehiclePhotos.has(v.image) && (
                                    <div className="relative aspect-video w-full overflow-hidden bg-black">
                                      <SiteImage
                                        src={v.image}
                                        alt={`${v.name}, a ${v.cls ?? c.label} in Grand Theft Auto VI`}
                                        fill
                                        sizes="(max-width: 640px) calc(100vw - 76px), (max-width: 1280px) 33vw, 264px"
                                        className="object-cover"
                                      />
                                    </div>
                                  )}
                                  <div className="p-3">
                                    <h4 className="font-semibold leading-tight text-foreground">{v.name}</h4>
                                    <p className="mt-1 text-xs text-muted">
                                      {[v.cls, v.seats ? `${v.seats} seats` : null, v.drive]
                                        .filter(Boolean)
                                        .join(" · ")}
                                    </p>
                                    {v.basedOn && (
                                      <p className="mt-1 text-xs text-muted">Looks like: {v.basedOn}</p>
                                    )}
                                    <dl className="mt-3 space-y-1.5">
                                      <Rating label="Speed" value={v.speed} />
                                      <Rating label="Accel." value={v.accel} />
                                      <Rating label="Handling" value={v.handling} />
                                    </dl>
                                    <CompareButton slug={slugOf(m)} name={v.name} />
                                    {vehicleLocations[slugOf(m)] && (
                                      <VehicleLocationButton
                                        name={v.name}
                                        images={vehicleLocations[slugOf(m)]}
                                      />
                                    )}
                                  </div>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </>
                    );
                  })()}
                </article>
              </Fragment>
            ))}
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="max-w-3xl">
              <h3 className="font-display text-2xl">Edition and pre-order rides</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {ultimateEditionRides.agreed.map((m) => (
                  <li
                    key={m}
                    className="border border-accent bg-accent-wash px-2.5 py-1 text-sm font-medium text-teal"
                  >
                    {m}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {ultimateEditionRides.note} See our{" "}
                <Link href="/editions" className="font-semibold text-pink hover:underline">
                  editions guide
                </Link>{" "}
                for what each edition includes.
              </p>
            </div>
          </div>

          <div className="mt-12 max-w-3xl">
            <h3 className="font-display text-2xl">Brand parallels</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {brandParallels.note}
            </p>
            <dl className="mt-4 grid grid-cols-1 gap-x-8 gap-y-1.5 text-sm sm:grid-cols-2">
              {brandParallels.pairs.map(([game, real]) => (
                <div key={game} className="flex justify-between gap-4 border-b border-line/50 py-1">
                  <dt className="font-semibold text-foreground">{game}</dt>
                  <dd className="text-muted">{real}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </div>

      <CompareTray />

      <RelatedLinks current="vehicles" className="mx-auto max-w-5xl px-5" />
    </>
  );
}
