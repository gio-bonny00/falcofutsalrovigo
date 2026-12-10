import type { Match } from "@/data/season";
import { contextLabel, falcoScore, formatCard, latestResults, opponentOf, outcomeOf, type Outcome } from "@/lib/season";
import { cn } from "@/lib/utils";
import { MatchScore } from "./MatchScore";
import { OutcomeSquare } from "./OutcomeSquare";

const OUTCOME_LABEL: Record<Outcome, string> = { V: "Vinta", N: "Pareggio", P: "Persa" };

/** "Atletico Roverdicrè" → "Atl. Roverdicrè" nelle card strette. */
const compact = (name: string) => name.replace(/^Atletico /, "Atl. ");

interface LatestResultsProps {
  matches: Match[];
  falcoName: string;
}

const ResultCard = ({ match, featured, falcoName }: { match: Match; featured: boolean; falcoName: string }) => {
  const outcome = outcomeOf(match)!;
  const score = falcoScore(match)!;
  const big = featured ? "text-[64px] leading-[56px]" : "text-[40px] leading-10";
  const name = featured ? "text-[17px]" : "text-[15px]";
  return (
    <article
      data-testid="result-card"
      data-featured={featured ? "true" : "false"}
      className={cn(
        "rounded-2xl bg-falco-card p-6 shadow-hairline",
        featured ? "flex-[1.6_1_340px]" : "flex-[1_1_220px]",
      )}
    >
      <div className="flex justify-between gap-3 text-[13px] text-falco-muted">
        <span>{`${formatCard(match.date, featured ? "long" : "short")} · ${contextLabel(match)}`}</span>
        {featured ? (
          <span className="flex items-center gap-2 text-falco-soft">
            <OutcomeSquare kind={outcome} label="" className="self-center" />
            {OUTCOME_LABEL[outcome]}
          </span>
        ) : (
          <OutcomeSquare kind={outcome} className="self-center" />
        )}
      </div>
      <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-y-1">
        <span className={cn(name, "font-medium")}>{featured ? falcoName : compact(falcoName)}</span>
        <span
          className={cn(
            "text-right font-display tabular-nums tracking-normal",
            big,
            outcome === "V" ? "text-falco-pink" : "text-falco-text",
          )}
        >
          {score.for}
        </span>
        <span className={cn(name, "text-falco-soft")}>{opponentOf(match)}</span>
        <span className={cn("text-right font-display tabular-nums tracking-normal text-falco-muted", big)}>
          {score.against}
        </span>
      </div>
    </article>
  );
};

export const LatestResults = ({ matches, falcoName }: LatestResultsProps) => {
  const latest = latestResults(matches, 4);
  return (
    <>
      <div className="mt-5 hidden flex-wrap gap-4 md:flex">
        {latest.map((m, i) => (
          <ResultCard key={m.id} match={m} featured={i === 0} falcoName={falcoName} />
        ))}
      </div>

      <div data-testid="results-list" className="mt-3 md:hidden">
        <div className="rounded-2xl bg-falco-card shadow-hairline">
          {latest.map((m, i) => (
            <div
              key={m.id}
              data-testid="result-row"
              className={cn(
                "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-0.5 px-4 py-3",
                i > 0 && "border-t border-falco-line",
              )}
            >
              <span className="text-xs leading-4 text-falco-muted">{`${formatCard(m.date, "short")} · ${contextLabel(m)}`}</span>
              <OutcomeSquare kind={outcomeOf(m)!} className="justify-self-end" />
              <span className="text-[15px]">{opponentOf(m)}</span>
              <MatchScore match={m} order="falco-first" className="text-[28px] leading-7" />
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs leading-4 text-falco-muted">{`Punteggio dell'${falcoName} sempre a sinistra`}</p>
      </div>
    </>
  );
};
