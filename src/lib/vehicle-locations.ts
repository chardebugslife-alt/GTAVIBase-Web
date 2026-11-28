/**
 * Where to find each vehicle, as one or more screenshots (e.g. the spot in the
 * world and the map position). Keyed by the same slug as `vehicleStats`. The
 * Location button on /vehicles only appears for vehicles with an entry here.
 * Images are WebP files in public/images/vehicle-locations/.
 */
export type VehicleLocationImage = {
  /** Site-relative WebP path. */
  src: string;
  /** Descriptive alt text: say where the screenshot shows the vehicle. */
  alt: string;
};

export const vehicleLocations: Record<string, VehicleLocationImage[]> = {
  "lapwing-silver-bullet-mallard": [
    {
      src: "/images/vehicle-locations/lapwing-silver-bullet-mallard-map.webp",
      alt: "GTA 6 map showing where to find the Lapwing Silver Bullet Mallard on the runway at Wild Hog Point, next to Port Gellhorn",
    },
  ],
};
