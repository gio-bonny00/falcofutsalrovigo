process.env.TZ = "America/Los_Angeles"; // fuso negativo: new Date("2026-12-14") qui sarebbe il 13
import { describe, it, expect } from "vitest";
import { SEASON_2627, GOLD_2526, STANDINGS_GOLD_2526, HOME_KICKOFF, STANDINGS_2627 } from "@/data/season";
import * as s from "@/lib/season";

const m = (id: string) => SEASON_2627.matches.find((x) => x.id === id)!;
const day = (iso: string, h = 10) => {
  const d = s.parseLocalDate(iso);
  d.setHours(h);
  return d;
};

describe("season", () => {
  it("legge le date come locali", () => {
    expect(s.parseLocalDate("2026-12-14").getDate()).toBe(14);
    expect(s.formatLong("2026-12-14")).toBe("Lunedì 14 dicembre");
    expect(s.formatShort("2026-11-09")).toEqual({ weekday: "Lun", day: "09/11" });
    expect(s.formatCard("2026-12-07", "long")).toBe("Lun 7 dicembre");
    expect(s.formatCard("2026-12-04", "short")).toBe("Ven 4 dic");
  });

  it("calcola esiti e bilancio 2026/27", () => {
    expect(s.outcomeOf(m("2627-02"))).toBe("P");
    expect(s.outcomeOf(m("2627-06"))).toBe("V");
    expect(s.outcomeOf(m("2627-01"))).toBeNull();
    expect(s.outcomeOf(GOLD_2526.matches[1])).toBe("N");
    const sum = s.summarize(SEASON_2627.matches);
    expect(sum).toEqual({ played: 6, won: 4, drawn: 0, lost: 2, goalsFor: 38, goalsAgainst: 29, toPlay: 6 });
    expect(s.summaryLine(sum)).toBe("6 giocate · 4 vinte · 2 perse · gol 38–29");
    expect(s.summaryLine(sum, { withToPlay: true })).toBe("6 giocate · 4 vinte · 2 perse · 6 da giocare");
    expect(s.summaryLine({ played: 1, won: 0, drawn: 1, lost: 0, goalsFor: 2, goalsAgainst: 2, toPlay: 0 })).toBe(
      "1 giocata · 0 vinte · 1 pareggio · 0 perse · gol 2–2",
    );
  });

  it("trova ultimi risultati e prossima partita", () => {
    expect(s.latestResults(SEASON_2627.matches, 4).map((x) => x.id)).toEqual(["2627-07", "2627-06", "2627-05", "2627-04"]);
    expect(s.nextMatch(SEASON_2627.matches, day("2026-12-10"))?.id).toBe("2627-08");
    expect(s.relativeDay(s.daysUntil("2026-12-14", day("2026-12-10")))).toBe("tra 4 giorni");
    expect(s.nextMatch(SEASON_2627.matches, day("2026-12-14", 20))?.id).toBe("2627-08");
    expect(s.relativeDay(0)).toBe("oggi");
    expect(s.relativeDay(1)).toBe("domani");
    expect(s.nextMatch(SEASON_2627.matches, day("2026-12-15"))?.id).toBe("2627-09");
    expect(s.nextMatch(SEASON_2627.matches, day("2027-02-09"))).toBeNull();
  });

  it("costruisce la striscia con la rinviata in fondo", () => {
    const items = s.stripItems(SEASON_2627.matches, m("2627-08"));
    expect(items.map((i) => i.kind)).toEqual(["P", "V", "V", "P", "V", "V", "next", "todo", "todo", "todo", "todo", "postponed"]);
    expect(items[0].label).toBe("09/11");
    expect(items[11].label).toBe("Loreo");
    // 15/12 senza risultato inserito: la partita del 14/12 resta "da giocare"
    expect(s.stripItems(SEASON_2627.matches, m("2627-09"))[6].kind).toBe("todo");
  });

  it("etichette di contesto, trasferte e iniziali", () => {
    expect(s.contextLabel(m("2627-07"))).toBe("in casa");
    expect(s.contextLabel(m("2627-04"))).toBe("a Lusia");
    expect(s.contextLabel(m("2627-06"))).toBe("recupero in trasferta");
    expect(s.awayVenuesLine(SEASON_2627.matches)).toBe("In trasferta quest'anno si gioca ad Ariano, a Lusia e a Rosolina");
    expect(s.initials("Atl. Contarina")).toBe("AC");
    expect(s.falcoScore(m("2627-04"))).toEqual({ for: 4, against: 3 });
    expect(s.opponentOf(m("2627-04"))).toBe("Meolo C5");
  });

  it("in casa si gioca sempre alle 21:30", () => {
    expect(HOME_KICKOFF).toBe("21:30");
    const home = SEASON_2627.matches.filter((x) => x.falco === "home");
    expect(home.length).toBeGreaterThan(0);
    for (const x of home) expect(x.kickoff, x.id).toBe("21:30");
  });

  it("classifica 2026/27 da Tuttocampo, coerente con le nostre partite", () => {
    expect(STANDINGS_2627.updated).toBe("2026-12-10");
    expect(STANDINGS_2627.rows).toHaveLength(13);
    expect(STANDINGS_2627.rows[0]).toMatchObject({ pos: 1, team: "Rovigo C5", pts: 15, g: 6, gf: 37, gs: 21, promotion: true });
    const falco = STANDINGS_2627.rows.find((r) => r.isFalco)!;
    expect(falco).toMatchObject({ pos: 4, team: "Atletico Roverdicrè", pts: 12, g: 6, v: 4, n: 0, p: 2, gf: 38, gs: 29 });
    const sum = s.summarize(SEASON_2627.matches);
    expect({ g: falco.g, v: falco.v, n: falco.n, p: falco.p, gf: falco.gf, gs: falco.gs }).toEqual({
      g: sum.played, v: sum.won, n: sum.drawn, p: sum.lost, gf: sum.goalsFor, gs: sum.goalsAgainst,
    });
    for (const r of STANDINGS_2627.rows) expect(r.pts, r.team).toBe(r.v * 3 + r.n);
  });

  it("conserva la classifica Gold 2025/26", () => {
    expect(STANDINGS_GOLD_2526).toHaveLength(8);
    expect(STANDINGS_GOLD_2526.find((r) => r.isFalco)).toMatchObject({ pos: 5, team: "Falco C5", pts: 10, gf: 35, gs: 34 });
  });
});
