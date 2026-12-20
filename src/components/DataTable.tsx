import { RichText } from "@/components/RichText";

export type TableData = {
  head: string[];
  /** Cells may use the inline markup RichText supports. The first cell of a
   *  row is its heading. */
  rows: string[][];
};

/** Reference table for guides. Up to three columns fit a phone; wider tables
 *  scroll sideways inside themselves. */
export function DataTable({ head, rows }: TableData) {
  return (
    <div className="mt-5 overflow-x-auto">
      <table className={`w-full text-left text-sm ${head.length > 3 ? "min-w-[540px]" : ""}`}>
        <thead>
          <tr className="border-b border-line text-xs uppercase tracking-wider text-teal">
            {head.map((h) => (
              <th key={h} scope="col" className="py-2 pr-4 font-normal">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-b border-line/50 align-top">
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="py-3 pr-4 font-semibold">
                    <RichText text={cell} />
                  </th>
                ) : (
                  <td key={i} className="py-3 pr-4 leading-relaxed text-muted">
                    <RichText text={cell} />
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
