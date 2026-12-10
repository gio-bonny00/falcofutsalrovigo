import { differenceInCalendarDays, format } from "date-fns";
import { it } from "date-fns/locale";
import type { Match } from "@/data/season";

export type Outcome = "V" | "N" | "P";
export type StripKind = Outcome | "next" | "todo" | "postponed";

export interface SeasonSummary {
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  toPlay: number;
}

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Legge "YYYY-MM-DD" come data locale (mai UTC). */
export function parseLocalDate(iso: string): Date {
  const [y, mo, d] = iso.split("-").map(Number);
  return new Date(y, mo - 1, d);
}

export function falcoScore(m: Match): { for: number; against: number } | null {
  if (m.status !== "played" || !m.score) return null;
  return m.falco === "home"
    ? { for: m.score.home, against: m.score.away }
    : { for: m.score.away, against: m.score.home };
}

export function outcomeOf(m: Match): Outcome | null {
  const sc = falcoScore(m);
  if (!sc) return null;
  if (sc.for > sc.against) return "V";
  if (sc.for < sc.against) return "P";
  return "N";
}

export function opponentOf(m: Match): string {
  return m.falco === "home" ? m.away : m.home;
}

const byDate = (a: Match, b: Match) => a.date.localeCompare(b.date);

export function summarize(matches: Match[]): SeasonSummary {
  const sum: SeasonSummary = { played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, toPlay: 0 };
  for (const m of matches) {
    const sc = falcoScore(m);
    if (!sc) {
      sum.toPlay += 1;
      continue;
    }
    sum.played += 1;
    sum.goalsFor += sc.for;
    sum.goalsAgainst += sc.against;
    const o = outcomeOf(m);
    if (o === "V") sum.won += 1;
    else if (o === "P") sum.lost += 1;
    else sum.drawn += 1;
  }
  return sum;
}

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export function summaryLine(s: SeasonSummary, opts: { withToPlay?: boolean } = {}): string {
  const parts = [count(s.played, "giocata", "giocate"), count(s.won, "vinta", "vinte")];
  if (s.drawn > 0) parts.push(count(s.drawn, "pareggio", "pareggi"));
  parts.push(count(s.lost, "persa", "perse"));
  parts.push(opts.withToPlay ? `${s.toPlay} da giocare` : `gol ${s.goalsFor}–${s.goalsAgainst}`);
  return parts.join(" · ");
}

export function latestResults(matches: Match[], n: number): Match[] {
  return matches
    .filter((m) => falcoScore(m) !== null)
    .sort(byDate)
    .reverse()
    .slice(0, n);
}

export function daysUntil(iso: string, today: Date): number {
  return differenceInCalendarDays(parseLocalDate(iso), today);
}

export function nextMatch(matches: Match[], today: Date): Match | null {
  return (
    matches
      .filter((m) => m.status === "scheduled" && daysUntil(m.date, today) >= 0)
      .sort(byDate)[0] ?? null
  );
}

export function relativeDay(days: number): string {
  if (days <= 0) return "oggi";
  if (days === 1) return "domani";
  return `tra ${days} giorni`;
}

export function formatShort(iso: string): { weekday: string; day: string } {
  const d = parseLocalDate(iso);
  return { weekday: capitalize(format(d, "EEE", { locale: it })), day: format(d, "dd/MM") };
}

export function formatLong(iso: string): string {
  return capitalize(format(parseLocalDate(iso), "EEEE d MMMM", { locale: it }));
}

/** "2026-12-10" → "10 dicembre" */
export function formatDayMonth(iso: string): string {
  return format(parseLocalDate(iso), "d MMMM", { locale: it });
}

export function formatCard(iso: string, month: "long" | "short"): string {
  const d = parseLocalDate(iso);
  const weekday = capitalize(format(d, "EEE", { locale: it }));
  return `${weekday} ${format(d, month === "long" ? "d MMMM" : "d MMM", { locale: it })}`;
}

export function contextLabel(m: Match): string {
  const recovery = m.note?.startsWith("recupero");
  if (recovery) return m.falco === "home" ? "recupero in casa" : "recupero in trasferta";
  return m.falco === "home" ? "in casa" : `a ${m.venue}`;
}

/** Tipo di quadratino per una partita: esito, prossima, da giocare o rinviata. */
export function matchKind(m: Match, nextId?: string): StripKind {
  if (m.status === "postponed") return "postponed";
  if (m.id === nextId) return "next";
  return outcomeOf(m) ?? "todo";
}

export function stripItems(matches: Match[], next: Match | null): { id: string; kind: StripKind; label: string }[] {
  const dated = matches.filter((m) => m.status !== "postponed").sort(byDate);
  const postponed = matches.filter((m) => m.status === "postponed").sort(byDate);
  return [...dated, ...postponed].map((m) => {
    const kind = matchKind(m, next?.id);
    const label = m.status === "postponed" && m.shortLabel ? m.shortLabel : formatShort(m.date).day;
    return { id: m.id, kind, label };
  });
}

export function awayVenuesLine(matches: Match[]): string {
  const venues: string[] = [];
  for (const m of [...matches].sort(byDate)) {
    if (m.falco === "away" && !venues.includes(m.venue)) venues.push(m.venue);
  }
  const withPrep = venues.map((v) => (/^[aeiouAEIOU]/.test(v) ? `ad ${v}` : `a ${v}`));
  const list =
    withPrep.length <= 1 ? withPrep.join("") : `${withPrep.slice(0, -1).join(", ")} e ${withPrep[withPrep.length - 1]}`;
  return `In trasferta quest'anno si gioca ${list}`;
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((w) => w.replace(/[^\p{L}\p{N}]/gu, ""))
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}
