import type { ReactNode } from "react";
import type { Match } from "@/data/season";
import { outcomeOf } from "@/lib/season";
import { cn } from "@/lib/utils";

interface MatchScoreProps {
  match: Match;
  /** "home-away": ordine casa–ospiti; "falco-first": prima i gol del Falco. */
  order?: "home-away" | "falco-first";
  className?: string;
}

/** Punteggio in Bebas: i gol del Falco sono rosa solo quando ha vinto. */
export const MatchScore = ({ match, order = "home-away", className }: MatchScoreProps) => {
  if (match.status !== "played" || !match.score) return null;
  const won = outcomeOf(match) === "V";
  const falcoGoals = match.falco === "home" ? match.score.home : match.score.away;
  const otherGoals = match.falco === "home" ? match.score.away : match.score.home;
  const falco = won ? <span className="text-falco-pink">{falcoGoals}</span> : <>{falcoGoals}</>;

  let left: ReactNode;
  let right: ReactNode;
  if (order === "falco-first") {
    left = falco;
    right = otherGoals;
  } else if (match.falco === "home") {
    left = falco;
    right = otherGoals;
  } else {
    left = otherGoals;
    right = falco;
  }

  return (
    <span className={cn("font-display tabular-nums tracking-normal", className)}>
      {left} – {right}
    </span>
  );
};
