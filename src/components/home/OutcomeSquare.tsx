import type { StripKind } from "@/lib/season";
import { cn } from "@/lib/utils";

const LABELS: Record<StripKind, string> = {
  V: "Vinta",
  N: "Pareggio",
  P: "Persa",
  next: "Prossima",
  todo: "Da giocare",
  postponed: "Rinviata",
};

const FILL: Record<StripKind, string> = {
  V: "bg-falco-pink",
  P: "bg-falco-loss",
  N: "border-[1.5px] border-falco-soft",
  next: "border-[1.5px] border-falco-text",
  todo: "border border-dashed border-[rgba(241,237,233,.34)]",
  postponed: "border border-dashed border-[rgba(241,237,233,.34)]",
};

interface OutcomeSquareProps {
  kind: StripKind;
  variant?: "dot" | "bar";
  label?: string;
  className?: string;
}

/** La firma del sito: un quadratino per partita. */
export const OutcomeSquare = ({ kind, variant = "dot", label, className }: OutcomeSquareProps) => (
  <span
    // label="" = decorativo (c'è già un testo accanto): nascosto ai lettori di schermo
    {...(label === "" ? { "aria-hidden": true } : { role: "img", "aria-label": label ?? LABELS[kind] })}
    className={cn(
      "box-border block shrink-0",
      variant === "dot" ? "h-3 w-3 rounded-[3px]" : "h-5 w-full rounded",
      FILL[kind],
      className,
    )}
  />
);
