import { AdSidebar } from "@/components/AdUnit";

/**
 * Left and right Google ad rails for wide desktop screens. Absolutely
 * positioned just outside the centred content column, so the column itself
 * keeps its exact width and layout. Hidden below 1400px, where the margins are
 * too narrow for a 160px skyscraper. Render inside a `relative` container.
 * Renders nothing visible until a sidebar ad slot is configured.
 */
export function AdRails() {
  return (
    <>
      <div className="absolute inset-y-0 right-full mr-4 hidden w-40 pt-8 min-[1400px]:block">
        <div className="sticky top-24">
          <AdSidebar style={{ minHeight: 600, width: 160 }} />
        </div>
      </div>
      <div className="absolute inset-y-0 left-full ml-4 hidden w-40 pt-8 min-[1400px]:block">
        <div className="sticky top-24">
          <AdSidebar style={{ minHeight: 600, width: 160 }} />
        </div>
      </div>
    </>
  );
}
