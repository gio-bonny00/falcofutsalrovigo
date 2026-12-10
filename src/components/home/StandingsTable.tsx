import type { StandingRow } from "@/data/season";
import { cn } from "@/lib/utils";

interface StandingsTableProps {
  title: string;
  note: string;
  rows: StandingRow[];
  sourceUrl: string;
  /** Livello del titolo: h3 dentro la sezione del calendario. */
  headingLevel?: "h3" | "span";
}

const cell = "border-b border-falco-line px-3 py-2.5 align-middle";
const num = cn(cell, "text-right");
const PROMOTION = "#4cc38a";

/** Classifica compatta: #, squadra, punti, giocate, gol fatti e subiti. La riga del Falco è evidenziata. */
export const StandingsTable = ({ title, note, rows, sourceUrl, headingLevel = "span" }: StandingsTableProps) => {
  const Heading = headingLevel;
  const hasPromotion = rows.some((r) => r.promotion);
  return (
    <section aria-label={title} className="overflow-hidden rounded-2xl bg-falco-card shadow-hairline">
      <div className="px-4 pb-3 pt-4">
        <Heading className="block text-sm font-medium">{title}</Heading>
        <span className="mt-0.5 block text-[13px] text-falco-muted">{note}</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[320px] border-separate border-spacing-0 text-sm tabular-nums [&_tbody_tr:last-child_td]:border-b-0">
          <thead>
            <tr className="bg-falco-deep text-[13px] text-falco-muted">
              <th scope="col" className={cn(cell, "text-left font-medium")} style={{ width: "9%" }}>
                #
              </th>
              <th scope="col" className={cn(cell, "text-left font-medium")} style={{ width: "47%" }}>
                Squadra
              </th>
              <th scope="col" className={cn(num, "font-medium")} style={{ width: "11%" }}>
                PT
              </th>
              <th scope="col" className={cn(num, "font-medium")} style={{ width: "11%" }}>
                G
              </th>
              <th scope="col" className={cn(num, "font-medium")} style={{ width: "11%" }}>
                GF
              </th>
              <th scope="col" className={cn(num, "font-medium")} style={{ width: "11%" }}>
                GS
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr
                key={r.pos}
                data-falco={r.isFalco ? "true" : undefined}
                className={r.isFalco ? "bg-falco-raised" : undefined}
              >
                <td
                  className={cn(cell, r.isFalco ? "font-medium text-falco-pink" : "text-falco-muted")}
                  style={r.promotion ? { boxShadow: `inset 2px 0 0 ${PROMOTION}` } : undefined}
                >
                  {r.pos}
                </td>
                <td className={cn(cell, r.isFalco && "font-medium text-falco-pink")}>{r.team}</td>
                <td className={cn(num, "font-medium")}>{r.pts}</td>
                <td className={cn(num, !r.isFalco && "text-falco-soft")}>{r.g}</td>
                <td className={cn(num, !r.isFalco && "text-falco-soft")}>{r.gf}</td>
                <td className={cn(num, !r.isFalco && "text-falco-soft")}>{r.gs}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-falco-line px-4 py-3 text-[13px]">
        {hasPromotion && (
          <span className="flex items-center gap-2 text-falco-muted">
            <span aria-hidden="true" className="h-3 w-0.5 rounded-full" style={{ background: PROMOTION }} />
            Promozione
          </span>
        )}
        <a
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-falco-soft transition-colors duration-150 ease-falco hover:text-falco-text"
        >
          Classifica completa su Tuttocampo →
        </a>
      </div>
    </section>
  );
};
