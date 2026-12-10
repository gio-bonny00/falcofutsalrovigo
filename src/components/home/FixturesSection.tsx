import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { HIDDEN_SECTIONS } from "@/config/sections";
import { COPPA_2526, GOLD_2526, SEASON_2627, STANDINGS_2627, STANDINGS_GOLD_2526 } from "@/data/season";
import { formatDayMonth, nextMatch } from "@/lib/season";
import { FixturesList } from "./FixturesList";
import { FixturesTable } from "./FixturesTable";
import { Standings2526, TUTTOCAMPO_URL } from "./hidden/Standings2526";
import { StandingsTable } from "./StandingsTable";

interface FixturesSectionProps {
  today: Date;
  showStandings?: boolean;
}

const trigger =
  "rounded-[6px] px-3 py-1 text-[13px] font-medium leading-5 text-falco-muted transition-colors duration-150 ease-falco hover:text-falco-text data-[state=active]:bg-falco-tab data-[state=active]:text-falco-text data-[state=active]:shadow-none md:px-4 md:py-2 md:text-sm";

export const FixturesSection = ({ today, showStandings = HIDDEN_SECTIONS.standings2526 }: FixturesSectionProps) => {
  const [season, setSeason] = useState("2627");
  const next = nextMatch(SEASON_2627.matches, today);

  return (
    <section id="partite" aria-labelledby="cal" className="mx-auto max-w-[1440px] px-6 pt-10 md:px-16 md:pt-24">
      <Tabs value={season} onValueChange={setSeason}>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 md:gap-x-4">
          <h2 id="cal" className="text-[22px] font-medium leading-7 md:text-[28px] md:leading-9">
            Calendario
          </h2>
          <TabsList
            aria-label="Stagione"
            className="h-auto rounded-[10px] bg-falco-card p-1 shadow-hairline md:row-span-2 md:self-end"
          >
            <TabsTrigger value="2627" className={trigger}>
              2026/27
            </TabsTrigger>
            <TabsTrigger value="2526" className={trigger}>
              2025/26
            </TabsTrigger>
          </TabsList>
          <p className="col-span-2 mt-1 text-[13px] leading-[18px] text-falco-muted md:col-span-1 md:text-sm md:leading-[22px]">
            {season === "2627" ? (
              `In campionato giochiamo con il nome ${SEASON_2627.falcoName}`
            ) : (
              <>
                5° nel Campionato Gold con 10 punti, Coppa UISP vinta ·{" "}
                <a
                  href={TUTTOCAMPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-falco-soft hover:text-falco-text"
                >
                  classifica su Tuttocampo
                </a>
              </>
            )}
          </p>
        </div>

        <TabsContent value="2627" className="mt-0">
          <div className="grid gap-4 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-8">
            <div className="min-w-0">
              <div className="mt-5 hidden md:block">
                <FixturesTable competition={SEASON_2627} nextId={next?.id} />
              </div>
              <FixturesList competition={SEASON_2627} nextId={next?.id} />
            </div>
            <div className="min-w-0 md:mt-5">
              <StandingsTable
                title="Classifica"
                note={`${STANDINGS_2627.phase} · aggiornata al ${formatDayMonth(STANDINGS_2627.updated)}`}
                rows={STANDINGS_2627.rows}
                sourceUrl={STANDINGS_2627.sourceUrl}
                headingLevel="h3"
              />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="2526" className="mt-0">
          <h3 className="mt-5 text-sm font-medium leading-5 text-falco-soft">{GOLD_2526.title}</h3>
          <div className="mt-2">
            <FixturesTable competition={GOLD_2526} />
          </div>
          <h3 className="mt-6 text-sm font-medium leading-5 text-falco-soft">{COPPA_2526.title}</h3>
          <div className="mt-2">
            <FixturesTable competition={COPPA_2526} />
          </div>
          {showStandings && (
            <div className="mt-6 max-w-xl">
              <Standings2526 rows={STANDINGS_GOLD_2526} />
            </div>
          )}
        </TabsContent>
      </Tabs>
    </section>
  );
};
