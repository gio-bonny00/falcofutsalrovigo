import type { Match } from "@/data/season";
import { nextMatch, stripItems, summarize, summaryLine } from "@/lib/season";
import { cn } from "@/lib/utils";
import { OutcomeSquare } from "./OutcomeSquare";

interface SeasonStripProps {
  matches: Match[];
  today: Date;
  title: string;
}

/** La firma del sito: una barra per partita, nell'ordine della stagione. */
export const SeasonStrip = ({ matches, today, title }: SeasonStripProps) => {
  const sum = summarize(matches);
  const items = stripItems(matches, nextMatch(matches, today));
  return (
    <div className="mt-4 flex flex-col gap-3 rounded-2xl bg-falco-deep p-4 shadow-hairline md:flex-row md:flex-wrap md:items-center md:gap-x-10 md:gap-y-4 md:px-6 md:py-5">
      <div className="md:flex-none">
        <div className="flex items-baseline justify-between">
          <span className="text-sm font-medium">{title}</span>
          <span className="text-xs text-falco-muted md:hidden">{`gol ${sum.goalsFor}–${sum.goalsAgainst}`}</span>
        </div>
        <div className="hidden text-[13px] text-falco-muted md:block">{summaryLine(sum)}</div>
      </div>

      <div
        data-testid="strip-bars"
        className="grid gap-1 md:flex-[1_1_560px] md:gap-2"
        style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
      >
        {items.map((it) => (
          <div key={it.id} className="flex flex-col gap-2">
            <OutcomeSquare kind={it.kind} variant="bar" />
            <span
              className={cn(
                "hidden text-[11px] leading-[14px] md:block",
                it.kind === "next" ? "text-falco-text" : "text-falco-muted",
              )}
            >
              {it.label}
            </span>
          </div>
        ))}
      </div>

      <div className="text-xs leading-4 text-falco-muted md:hidden">{summaryLine(sum, { withToPlay: true })}</div>

      <div className="hidden gap-4 text-xs text-falco-muted md:flex md:flex-none">
        <span className="flex items-center gap-2"><OutcomeSquare kind="V" label="" />Vinta</span>
        {sum.drawn > 0 && <span className="flex items-center gap-2"><OutcomeSquare kind="N" label="" />Pareggio</span>}
        <span className="flex items-center gap-2"><OutcomeSquare kind="P" label="" />Persa</span>
        <span className="flex items-center gap-2"><OutcomeSquare kind="todo" label="" />Da giocare</span>
      </div>
    </div>
  );
};
