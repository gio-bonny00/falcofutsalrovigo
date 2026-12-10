import type { StandingRow } from "@/data/season";
import { StandingsTable } from "../StandingsTable";

export const TUTTOCAMPO_URL = "https://www.tuttocampo.it/Veneto/AmatoriUISP/GironeBCalcioa5GoldenRovigo/Classifica";

/** Classifica completa del Campionato Gold 2025/26. Nascosta: si attiva da HIDDEN_SECTIONS.standings2526. */
export const Standings2526 = ({ rows }: { rows: StandingRow[] }) => (
  <StandingsTable title="Classifica Campionato Gold" note="7 giornate" rows={rows} sourceUrl={TUTTOCAMPO_URL} />
);
