import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { parseStandingsRows, mergeSeasonData } from "./tuttocampo-parser.mjs";

const FALCO = "Atletico Roverdicrè";

const makeRawRows = () => [
  { pos: "1", team: "Rovigo C5", pts: "15", g: "6", v: "5", n: "0", p: "1", gf: "37", gs: "21", promotion: true },
  { pos: "2", team: "G.S. Ariano", pts: "12", g: "5", v: "4", n: "0", p: "1", gf: "37", gs: "18", promotion: false },
  { pos: "3", team: "Union CGS Corbola", pts: "12", g: "6", v: "4", n: "0", p: "2", gf: "35", gs: "16", promotion: false },
  { pos: "4", team: FALCO, pts: "12", g: "6", v: "4", n: "0", p: "2", gf: "38", gs: "29", promotion: false },
  { pos: "5", team: "Atletico Contarina", pts: "10", g: "6", v: "3", n: "1", p: "2", gf: "23", gs: "25", promotion: false },
  { pos: "6", team: "PSM C5", pts: "10", g: "6", v: "3", n: "1", p: "2", gf: "28", gs: "23", promotion: false },
  { pos: "7", team: "Meolo C5", pts: "9", g: "5", v: "3", n: "0", p: "2", gf: "26", gs: "15", promotion: false },
  { pos: "8", team: "Casa per Casa Gruppo", pts: "9", g: "6", v: "3", n: "0", p: "3", gf: "19", gs: "26", promotion: false },
];

describe("parseStandingsRows", () => {
  it("parses valid rows, marks Falco, and preserves promotion", () => {
    const rows = parseStandingsRows(makeRawRows(), FALCO);
    assert.equal(rows.length, 8);
    assert.deepEqual(rows[0], {
      pos: 1,
      team: "Rovigo C5",
      pts: 15,
      g: 6,
      v: 5,
      n: 0,
      p: 1,
      gf: 37,
      gs: 21,
      isFalco: false,
      promotion: true,
    });
    assert.equal(rows[3].isFalco, true);
    assert.equal(rows[3].promotion, undefined);
  });

  it("throws when fewer than 8 rows are provided", () => {
    assert.throws(() => parseStandingsRows(makeRawRows().slice(0, 3), FALCO), /Standings/i);
  });

  it("matches Falco team name case- and accent-insensitively", () => {
    const rowsWithAccent = makeRawRows();
    rowsWithAccent[3].team = "Atletico Roverdicré";
    const rows = parseStandingsRows(rowsWithAccent, FALCO);
    assert.equal(rows[3].isFalco, true);
  });

  it("throws when Falco team is missing from standings", () => {
    const withoutFalco = makeRawRows().filter((r) => r.team !== FALCO);
    withoutFalco.push({ pos: "9", team: "Loreo C5", pts: "6", g: "5", v: "2", n: "0", p: "3", gf: "9", gs: "21", promotion: false });
    assert.throws(() => parseStandingsRows(withoutFalco, FALCO), /Falco/i);
  });
});

describe("mergeSeasonData", () => {
  const baseData = {
    competition: {
      title: "Campionato UISP 2026/27",
      falcoName: FALCO,
      matches: [
        {
          id: "2627-01",
          date: "2026-11-02",
          kickoff: "21:30",
          home: FALCO,
          away: "Loreo C5",
          falco: "home",
          venue: "SM Venezze",
          status: "postponed",
          note: "data da definire",
          shortLabel: "Loreo",
        },
        {
          id: "2627-08",
          date: "2026-12-14",
          kickoff: "21:30",
          home: FALCO,
          away: "Atletico Contarina",
          falco: "home",
          venue: "SM Venezze",
          status: "scheduled",
        },
      ],
    },
    standings: {
      updated: "2026-12-10",
      phase: "Girone di qualificazione",
      sourceUrl: "https://www.tuttocampo.it/Veneto/AmatoriUISP/GironeUnicoCalcioa5Rovigo",
      rows: parseStandingsRows(makeRawRows(), FALCO),
    },
  };

  it("returns changed: false and preserves updated date when nothing changed", () => {
    const { nextData, changed } = mergeSeasonData(baseData, {
      standingsRows: parseStandingsRows(makeRawRows(), FALCO),
      parsedMatches: [],
      todayIso: "2026-12-18",
    });
    assert.equal(changed, false);
    assert.equal(nextData.standings.updated, "2026-12-10");
  });

  it("updates scheduled match to played and preserves custom fields", () => {
    const updatedStandings = parseStandingsRows(makeRawRows(), FALCO);
    updatedStandings[3].pts = 15;
    updatedStandings[3].g = 7;
    updatedStandings[3].v = 5;

    const { nextData, changed } = mergeSeasonData(baseData, {
      standingsRows: updatedStandings,
      parsedMatches: [
        {
          home: FALCO,
          away: "Atletico Contarina",
          date: "2026-12-14",
          kickoff: "21:30",
          status: "played",
          score: { home: 6, away: 2 },
        },
      ],
      todayIso: "2026-12-18",
    });

    assert.equal(changed, true);
    assert.equal(nextData.standings.updated, "2026-12-18");
    assert.deepEqual(nextData.competition.matches[1], {
      id: "2627-08",
      date: "2026-12-14",
      kickoff: "21:30",
      home: FALCO,
      away: "Atletico Contarina",
      falco: "home",
      venue: "SM Venezze",
      status: "played",
      score: { home: 6, away: 2 },
    });
    // Postponed match without new score stays postponed with note & shortLabel intact
    assert.equal(nextData.competition.matches[0].status, "postponed");
    assert.equal(nextData.competition.matches[0].note, "data da definire");
    assert.equal(nextData.competition.matches[0].shortLabel, "Loreo");
  });
});
