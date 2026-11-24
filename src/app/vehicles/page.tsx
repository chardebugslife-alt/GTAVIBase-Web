import type { Metadata } from "next";
import Image from "next/image";
import { mediaKey } from "@/lib/media";
import { vehicleStats } from "@/lib/vehicle-stats";
import Link from "next/link";
import { AdRails } from "@/components/AdRails";
import { VehicleFilter } from "@/components/VehicleFilter";
import { CompareButton, CompareTray } from "@/components/VehicleCompare";
import { JsonLd } from "@/components/JsonLd";
import { RelatedLinks } from "@/components/RelatedLinks";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import {
  vehicleCategories,
  ultimateEditionRides,
  vehicleDisputes,
  brandParallels,
} from "@/lib/guide-data";

export const metadata: Metadata = pageMetadata({
  title: "GTA 6 Vehicles: Cars, Bikes, Boats & Aircraft",
  description:
    "Every GTA 6 vehicle category with the models players have found since launch: sports cars, supercars, muscle, SUVs, bikes, boats, helicopters, planes and police vehicles, plus Ultimate Edition rides.",
  path: "/vehicles",
});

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
        <header>
          <p className="text-sm uppercase tracking-wider text-teal">
            GTA VI Guide
          </p>
          <h1 className="mt-2 font-display text-5xl sm:text-6xl">
            <span className="gradient-text">Vehicles</span>
          </h1>
        </header>

        <section aria-labelledby="db-heading" className="mt-12">
          <h2 id="db-heading" className="font-display text-3xl">
            Vehicle database by class
          </h2>
          <VehicleFilter
            classes={vehicleCategories.map((c) => ({ slug: c.slug, label: c.label, count: c.models.length }))}
          />
          <div className="mt-8 space-y-6">
            {vehicleCategories.map((c) => (
              <article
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
                  const plain = c.models.filter((m) => !vehicleStats[slugOf(m)]);
                  return (
                    <>
                      {withCard.length > 0 && (
                        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                          {withCard.map((m) => {
                            const v = vehicleStats[slugOf(m)];
                            return (
                              <li key={m} data-name={m.toLowerCase()} className="border border-line bg-background">
                                <div className="relative aspect-video w-full overflow-hidden bg-black">
                                  <Image
                                    src={mediaKey(v.image)}
                                    alt={`${v.name}, a ${v.cls ?? c.label} in Grand Theft Auto VI`}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 360px"
                                    className="object-contain"
                                  />
                                </div>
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
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                      {plain.length > 0 && (
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {plain.map((m) => (
                            <li
                              key={m}
                              data-name={m.toLowerCase()}
                              className="border border-line bg-background px-2.5 py-1 text-sm text-secondary"
                            >
                              {m}
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  );
                })()}
              </article>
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
            <div className="max-w-3xl">
              <h3 className="font-display text-2xl">Where sources disagree</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
                {vehicleDisputes.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 max-w-3xl">
            <h3 className="font-display text-2xl">Brand parallels</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {brandParallels.note} Source: {brandParallels.source}.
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
