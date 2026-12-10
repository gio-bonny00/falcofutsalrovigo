import type { Competition, Match } from "@/data/season";
import { formatShort, matchKind } from "@/lib/season";
import { cn } from "@/lib/utils";
import { MatchScore } from "./MatchScore";
import { OutcomeSquare } from "./OutcomeSquare";

interface FixturesTableProps {
  competition: Competition;
  nextId?: string;
}

const cell = "border-b border-falco-line px-4 py-3 align-middle";

const Result = ({ match, isNext }: { match: Match; isNext: boolean }) => {
  if (match.status === "played") return <MatchScore match={match} className="text-2xl leading-6" />;
  if (match.status === "postponed") {
    return (
      <span className="text-[13px] text-falco-muted">
        Rinviata
        {match.note && <span className="block text-xs leading-4">{match.note}</span>}
      </span>
    );
  }
  return (
    <span
      className={cn(
        "font-display text-2xl leading-6 tabular-nums tracking-normal",
        isNext ? "text-falco-text" : "text-falco-muted",
      )}
    >
      {match.kickoff ?? "–"}
    </span>
  );
};

/** Tabella del calendario: casa a destra, risultato (o orario) al centro, ospiti a sinistra. */
export const FixturesTable = ({ competition, nextId }: FixturesTableProps) => {
  const matches = [...competition.matches].sort((a, b) => a.date.localeCompare(b.date));
  return (
    <div className="overflow-x-auto rounded-2xl bg-falco-card shadow-hairline">
      <table aria-label={competition.title} className="w-full min-w-[720px] border-separate border-spacing-0 text-sm tabular-nums [&_tbody_tr:last-child_td]:border-b-0">
        <thead>
          <tr className="bg-falco-deep text-[13px] text-falco-muted">
            <th scope="col" className={cn(cell, "text-left font-medium")} style={{ width: "16%" }}>Data</th>
            <th scope="col" className={cn(cell, "text-right font-medium")} style={{ width: "29%" }}>Casa</th>
            <th scope="col" className={cn(cell, "text-center font-medium")} style={{ width: "13%" }}>Risultato</th>
            <th scope="col" className={cn(cell, "text-left font-medium")} style={{ width: "29%" }}>Ospiti</th>
            <th scope="col" className={cn(cell, "text-left font-medium")} style={{ width: "13%" }}>Luogo</th>
          </tr>
        </thead>
        <tbody>
          {matches.map((m) => {
            const isNext = m.id === nextId;
            const bg = isNext ? "bg-falco-raised" : undefined;
            const d = formatShort(m.date);
            const note = isNext ? "prossima" : m.status === "postponed" ? undefined : m.note;
            const team = (side: "home" | "away") => (m.falco === side ? "font-medium" : "text-falco-soft");
            return (
              <tr key={m.id} data-next={isNext ? "true" : undefined}>
                <td className={cn(cell, bg)}>
                  <div className="flex items-center gap-3">
                    <OutcomeSquare kind={matchKind(m, nextId)} />
                    <span className={cn(isNext && "font-medium")}>
                      <span className={isNext ? "font-normal text-falco-soft" : "text-falco-muted"}>{d.weekday}</span>{" "}
                      {d.day}
                      {note && <span className="block text-xs font-normal leading-4 text-falco-muted">{note}</span>}
                    </span>
                  </div>
                </td>
                <td className={cn(cell, bg, "text-right", team("home"))}>{m.home}</td>
                <td className={cn(cell, bg, "text-center")}>
                  <Result match={m} isNext={isNext} />
                </td>
                <td className={cn(cell, bg, team("away"))}>{m.away}</td>
                <td className={cn(cell, bg, "text-falco-soft")}>{m.venue}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
