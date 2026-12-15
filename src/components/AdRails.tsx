import { AdSidebar } from "@/components/AdUnit";
import { adUnitsEnabled } from "@/lib/ads";

/**
 * Left and right Google ad rails for wide desktop screens. Absolutely
 * positioned just outside the centred content column, so the column itself
 * keeps its exact width and layout. Hidden below 1400px, where the margins are
 * too narrow for a 160px skyscraper. Render inside a `relative` container.
 * Renders nothing visible until a sidebar ad slot is configured.
 */
export function AdRails({ wide = false }: { wide?: boolean }) {
  if (!adUnitsEnabled) return null;
  // Wider content columns (e.g. the 1120px landing page) need a wider screen
  // before the 160px rails fit in the margins.
  const show = "min-[1400px]:block";
  // The wide landing column has 28px of inner padding, so the rails can tuck 20px
  // into it and still clear the content, fitting from 1400px up.
  const right = wide ? "right-[calc(100%-20px)]" : "right-full mr-4";
  const left = wide ? "left-[calc(100%-20px)]" : "left-full ml-4";
  return (
    <>
      <div className={`absolute inset-y-0 ${right} hidden w-40 pt-8 ${show}`}>
        <div className="sticky top-24">
          <AdSidebar style={{ minHeight: 600, width: 160 }} />
        </div>
      </div>
      <div className={`absolute inset-y-0 ${left} hidden w-40 pt-8 ${show}`}>
        <div className="sticky top-24">
          <AdSidebar style={{ minHeight: 600, width: 160 }} />
        </div>
      </div>
    </>
  );
}
