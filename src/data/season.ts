/**
 * Partite, risultati e classifiche del sito.
 * I dati della stagione 2026/27 sono in `season-2627.json` (aggiornati automaticamente da Tuttocampo).
 */
import season2627Data from "./season-2627.json";

export type MatchStatus = "played" | "scheduled" | "postponed";

export interface Match {
  id: string;
  /** "YYYY-MM-DD". Per le partite rinviate è la data originale. */
  date: string;
  /** "21:00", oppure null se l'orario non è noto. */
  kickoff: string | null;
  home: string;
  away: string;
  falco: "home" | "away";
  venue: string;
  status: MatchStatus;
  score?: { home: number; away: number };
  note?: string;
  /** Etichetta nella striscia della stagione per le partite senza data. */
  shortLabel?: string;
}

export interface Competition {
  title: string;
  falcoName: string;
  matches: Match[];
}

export interface StandingRow {
  pos: number;
  team: string;
  pts: number;
  g: number;
  v: number;
  n: number;
  p: number;
  gf: number;
  gs: number;
  isFalco: boolean;
  /** Zona promozione, come la segna Tuttocampo. */
  promotion?: boolean;
}

export interface Standings {
  /** Data dell'ultimo aggiornamento, "YYYY-MM-DD". */
  updated: string;
  phase: string;
  sourceUrl: string;
  rows: StandingRow[];
}

/** Le partite in casa iniziano sempre a quest'ora. */
export const HOME_KICKOFF = "21:30";

export const HOME_VENUE = {
  name: "SM Venezze",
  label: "Palestra di San Martino di Venezze",
  address: "Piazzale Sandro Pertini 1, 45030 San Martino di Venezze (RO)",
  mapsUrl: "https://maps.app.goo.gl/Lx4vMGD3YUVKjatS8",
} as const;

export const SEASON_2627: Competition = season2627Data.competition as Competition;

const FALCO = "Il Falco";

export const GOLD_2526: Competition = {
  title: "Campionato Gold",
  falcoName: FALCO,
  matches: [
    { id: "2526-G1", date: "2026-03-04", kickoff: "21:00", home: "BC Serramenti", away: FALCO, falco: "away", venue: "Lusia", status: "played", score: { home: 4, away: 6 } },
    { id: "2526-G2", date: "2026-03-09", kickoff: "22:00", home: "GS Ariano", away: FALCO, falco: "away", venue: "Ariano", status: "played", score: { home: 5, away: 5 } },
    { id: "2526-G3", date: "2026-03-16", kickoff: "21:30", home: FALCO, away: "Scarsenal", falco: "home", venue: "Tassina", status: "played", score: { home: 4, away: 7 } },
    { id: "2526-G4", date: "2026-03-23", kickoff: "21:30", home: FALCO, away: "Polesine Massetti", falco: "home", venue: "Tassina", status: "played", score: { home: 6, away: 7 } },
    { id: "2526-G5", date: "2026-04-02", kickoff: "21:15", home: "Murazze", away: FALCO, falco: "away", venue: "Porto Viro", status: "played", score: { home: 7, away: 2 } },
    { id: "2526-G6", date: "2026-04-13", kickoff: "21:00", home: "Union River", away: FALCO, falco: "away", venue: "Gavello", status: "played", score: { home: 2, away: 8 } },
    { id: "2526-G7", date: "2026-04-20", kickoff: "21:30", home: FALCO, away: "Atl. Contarina", falco: "home", venue: "Tassina", status: "played", score: { home: 4, away: 2 } },
  ],
};

const FALCO_C5 = "Falco C5";

export const COPPA_2526: Competition = {
  title: "Coppa UISP Rovigo",
  falcoName: FALCO_C5,
  matches: [
    { id: "2526-C1", date: "2026-04-10", kickoff: "21:00", home: "Atl. Contarina", away: FALCO_C5, falco: "away", venue: "Porto Tolle", status: "played", score: { home: 8, away: 6 }, note: "semifinale, andata" },
    { id: "2526-C2", date: "2026-04-27", kickoff: "21:30", home: FALCO_C5, away: "Atl. Contarina", falco: "home", venue: "Tassina", status: "played", score: { home: 5, away: 2 }, note: "semifinale, ritorno" },
    { id: "2526-C3", date: "2026-05-18", kickoff: "21:30", home: FALCO_C5, away: "Acras Murazze", falco: "home", venue: "SM Venezze", status: "played", score: { home: 7, away: 4 }, note: "finale" },
  ],
};

export const STANDINGS_GOLD_2526: StandingRow[] = [
  { pos: 1, team: "Polesine Massetti", pts: 18, g: 7, v: 6, n: 0, p: 1, gf: 44, gs: 19, isFalco: false },
  { pos: 2, team: "G.S. Ariano", pts: 16, g: 7, v: 5, n: 1, p: 1, gf: 37, gs: 29, isFalco: false },
  { pos: 3, team: "Acras Murazze", pts: 15, g: 7, v: 5, n: 0, p: 2, gf: 32, gs: 22, isFalco: false },
  { pos: 4, team: "BC Serramenti", pts: 12, g: 7, v: 4, n: 0, p: 3, gf: 37, gs: 29, isFalco: false },
  { pos: 5, team: "Falco C5", pts: 10, g: 7, v: 3, n: 1, p: 3, gf: 35, gs: 34, isFalco: true },
  { pos: 6, team: "Scarsenal FC", pts: 9, g: 7, v: 3, n: 0, p: 4, gf: 29, gs: 44, isFalco: false },
  { pos: 7, team: "Atl. Contarina", pts: 3, g: 7, v: 1, n: 0, p: 6, gf: 34, gs: 46, isFalco: false },
  { pos: 8, team: "Union River C5", pts: 0, g: 7, v: 0, n: 0, p: 7, gf: 15, gs: 40, isFalco: false },
];

export const STANDINGS_2627: Standings = season2627Data.standings as Standings;
