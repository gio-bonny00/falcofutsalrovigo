import type { StandingRow } from "@/data/season";
import { cn } from "@/lib/utils";

export const TUTTOCAMPO_URL = "https://www.tuttocampo.it/Veneto/AmatoriUISP/GironeBCalcioa5GoldenRovigo/Classifica";

const cell = "border-b border-falco-line px-3 py-2.5 align-middle";
const num = cn(cell, "text-right");

/** Classifica completa del Campionato Gold 2025/26. Nascosta: si attiva da HIDDEN_SECTIONS.standings2526. */
export const Standings2526 = ({ rows }: { rows: StandingRow[] }) => (
  <div className="overflow-hidden rounded-2xl bg-falco-card shadow-hairline">
    <div className="flex items-baseline justify-between px-4 pb-3 pt-4">
      <span className="text-sm font-medium">Classifica Campionato Gold</span>
      <span className="text-[13px] text-falco-muted">7 giornate</span>
    </div>
    <table className="w-full border-separate border-spacing-0 text-sm tabular-nums [&_tbody_tr:last-child_td]:border-b-0">
      <thead>
        <tr className="bg-falco-deep text-[13px] font-medium text-falco-muted">
          <th scope="col" className={cn(cell, "text-left font-medium")} style={{ width: "10%" }}>#</th>
          <th scope="col" className={cn(cell, "text-left font-medium")} style={{ width: "54%" }}>Squadra</th>
          <th scope="col" className={cn(num, "font-medium")} style={{ width: "12%" }}>PT</th>
          <th scope="col" className={cn(num, "font-medium")} style={{ width: "12%" }}>GF</th>
          <th scope="col" className={cn(num, "font-medium")} style={{ width: "12%" }}>GS</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.pos} data-falco={r.isFalco ? "true" : undefined} className={r.isFalco ? "bg-falco-raised" : undefined}>
            <td className={cn(cell, r.isFalco ? "font-medium text-falco-pink" : "text-falco-muted")}>{r.pos}</td>
            <td className={cn(cell, r.isFalco && "font-medium text-falco-pink")}>{r.team}</td>
            <td className={cn(num, "font-medium")}>{r.pts}</td>
            <td className={cn(num, !r.isFalco && "text-falco-soft")}>{r.gf}</td>
            <td className={cn(num, !r.isFalco && "text-falco-soft")}>{r.gs}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <a
      href={TUTTOCAMPO_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="block border-t border-falco-line px-4 py-3 text-[13px] text-falco-soft transition-colors duration-150 ease-falco hover:text-falco-text"
    >
      Classifica completa su Tuttocampo →
    </a>
  </div>
);
