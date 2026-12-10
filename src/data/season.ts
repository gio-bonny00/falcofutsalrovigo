/**
 * Partite, risultati e classifiche del sito.
 * Per aggiornare un risultato: cambia `status` in "played" e aggiungi `score` (casa–ospiti).
 */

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

const AR = "Atletico Roverdicrè";

export const SEASON_2627: Competition = {
  title: "Campionato UISP 2026/27",
  falcoName: AR,
  matches: [
    { id: "2627-01", date: "2026-11-02", kickoff: HOME_KICKOFF, home: AR, away: "Nuovo Loreo 23", falco: "home", venue: "SM Venezze", status: "postponed", note: "data da definire", shortLabel: "Loreo" },
    { id: "2627-02", date: "2026-11-09", kickoff: "21:30", home: "GS Ariano Café Bistrot", away: AR, falco: "away", venue: "Ariano", status: "played", score: { home: 7, away: 5 } },
    { id: "2627-03", date: "2026-11-16", kickoff: HOME_KICKOFF, home: AR, away: "Arquà Polesine", falco: "home", venue: "SM Venezze", status: "played", score: { home: 6, away: 3 } },
    { id: "2627-04", date: "2026-11-23", kickoff: "21:50", home: "Meolo C5", away: AR, falco: "away", venue: "Lusia", status: "played", score: { home: 3, away: 4 } },
    { id: "2627-05", date: "2026-11-30", kickoff: HOME_KICKOFF, home: AR, away: "Rovigo Calcio 5", falco: "home", venue: "SM Venezze", status: "played", score: { home: 4, away: 7 } },
    { id: "2627-06", date: "2026-12-04", kickoff: null, home: "Havana Rosolina Mare", away: AR, falco: "away", venue: "Rosolina", status: "played", score: { home: 7, away: 8 }, note: "recupero 1ª giornata" },
    { id: "2627-07", date: "2026-12-07", kickoff: HOME_KICKOFF, home: AR, away: "Bedendo Prefabbricati", falco: "home", venue: "SM Venezze", status: "played", score: { home: 11, away: 2 } },
    { id: "2627-08", date: "2026-12-14", kickoff: HOME_KICKOFF, home: AR, away: "Atl. Contarina", falco: "home", venue: "SM Venezze", status: "scheduled" },
    { id: "2627-09", date: "2027-01-13", kickoff: "21:00", home: "Casa per Casa Gruppo", away: AR, falco: "away", venue: "Lusia", status: "scheduled" },
    { id: "2627-10", date: "2027-01-18", kickoff: HOME_KICKOFF, home: AR, away: "Union CGS Corbola", falco: "home", venue: "SM Venezze", status: "scheduled" },
    { id: "2627-11", date: "2027-01-25", kickoff: HOME_KICKOFF, home: AR, away: "PSM C5", falco: "home", venue: "SM Venezze", status: "scheduled" },
    { id: "2627-12", date: "2027-02-08", kickoff: "21:00", home: "BC Serramenti", away: AR, falco: "away", venue: "Lusia", status: "scheduled" },
  ],
};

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

/**
 * Classifica 2026/27 copiata da Tuttocampo (Amatori UISP - Calcio a 5 Rovigo).
 * Per aggiornarla: cambia `updated` e i numeri delle righe.
 */
export const STANDINGS_2627: Standings = {
  updated: "2026-12-10",
  phase: "Girone di qualificazione",
  sourceUrl: "https://www.tuttocampo.it/Veneto/AmatoriUISP/GironeUnicoCalcioa5Rovigo",
  rows: [
    { pos: 1, team: "Rovigo C5", pts: 15, g: 6, v: 5, n: 0, p: 1, gf: 37, gs: 21, isFalco: false, promotion: true },
    { pos: 2, team: "G.S. Ariano", pts: 12, g: 5, v: 4, n: 0, p: 1, gf: 37, gs: 18, isFalco: false },
    { pos: 3, team: "Union CGS Corbola", pts: 12, g: 6, v: 4, n: 0, p: 2, gf: 35, gs: 16, isFalco: false },
    { pos: 4, team: "Atletico Roverdicrè", pts: 12, g: 6, v: 4, n: 0, p: 2, gf: 38, gs: 29, isFalco: true },
    { pos: 5, team: "Atletico Contarina", pts: 10, g: 6, v: 3, n: 1, p: 2, gf: 23, gs: 25, isFalco: false },
    { pos: 6, team: "PSM C5", pts: 10, g: 6, v: 3, n: 1, p: 2, gf: 28, gs: 23, isFalco: false },
    { pos: 7, team: "Meolo C5", pts: 9, g: 5, v: 3, n: 0, p: 2, gf: 26, gs: 15, isFalco: false },
    { pos: 8, team: "Casa per Casa Gruppo", pts: 9, g: 6, v: 3, n: 0, p: 3, gf: 19, gs: 26, isFalco: false },
    { pos: 9, team: "Havana Rosolina", pts: 8, g: 6, v: 2, n: 2, p: 2, gf: 33, gs: 34, isFalco: false },
    { pos: 10, team: "Loreo C5", pts: 6, g: 5, v: 2, n: 0, p: 3, gf: 9, gs: 21, isFalco: false },
    { pos: 11, team: "BC Serramenti", pts: 6, g: 7, v: 2, n: 0, p: 5, gf: 21, gs: 36, isFalco: false },
    { pos: 12, team: "Arquà Polesine", pts: 3, g: 6, v: 1, n: 0, p: 5, gf: 22, gs: 37, isFalco: false },
    { pos: 13, team: "Bedendo Prefabbricati", pts: 0, g: 6, v: 0, n: 0, p: 6, gf: 21, gs: 48, isFalco: false },
  ],
};
