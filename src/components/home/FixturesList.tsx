import { useState } from "react";
import type { Competition, Match } from "@/data/season";
import { formatShort, matchKind, opponentOf } from "@/lib/season";
import { cn } from "@/lib/utils";
import { MatchScore } from "./MatchScore";
import { OutcomeSquare } from "./OutcomeSquare";

interface FixturesListProps {
  competition: Competition;
  nextId?: string;
}

const meta = (m: Match) => {
  if (m.status === "postponed") return `Rinviata · ${m.note ?? "data da definire"} · ${m.venue}`;
  const d = formatShort(m.date);
  return [`${d.weekday} ${d.day}`, m.kickoff, m.venue].filter(Boolean).join(" · ");
};

/** Calendario su mobile: prima le partite da giocare, le giocate a richiesta. */
export const FixturesList = ({ competition, nextId }: FixturesListProps) => {
  const [showPlayed, setShowPlayed] = useState(false);
  const sorted = [...competition.matches].sort((a, b) => a.date.localeCompare(b.date));
  const played = sorted.filter((m) => m.status === "played");
  const upcoming = [
    ...sorted.filter((m) => m.status === "scheduled"),
    ...sorted.filter((m) => m.status === "postponed"),
  ];
  const rows = showPlayed ? [...played, ...upcoming] : upcoming;

  return (
    <div data-testid="fixtures-list" className="mt-3 md:hidden">
      <div className="overflow-hidden rounded-2xl bg-falco-card shadow-hairline">
        {rows.map((m, i) => {
          const isNext = m.id === nextId;
          return (
            <div
              key={m.id}
              className={cn(
                "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-0.5 px-4 py-3",
                i > 0 && "border-t border-falco-line",
                isNext && "bg-falco-raised",
              )}
            >
              <span className={cn("text-xs leading-4", isNext ? "font-medium text-falco-text" : "text-falco-muted")}>
                {meta(m)}
              </span>
              {isNext ? (
                <span className="text-xs font-medium">Prossima</span>
              ) : (
                <OutcomeSquare kind={matchKind(m, nextId)} className="justify-self-end" />
              )}
              <span className="text-sm">{opponentOf(m)}</span>
              {m.status === "played" ? (
                <MatchScore match={m} order="falco-first" className="text-[22px] leading-6" />
              ) : (
                <span />
              )}
            </div>
          );
        })}
      </div>
      {played.length > 0 && (
        <button
          type="button"
          onClick={() => setShowPlayed((v) => !v)}
          className="mt-3 flex h-11 w-full items-center justify-center rounded-[10px] bg-falco-raised text-sm font-medium shadow-hairline-btn"
        >
          {showPlayed ? "Nascondi le partite giocate" : `Mostra le ${played.length} partite giocate`}
        </button>
      )}
    </div>
  );
};
