import { Trophy } from "lucide-react";
import coppaUisp from "@/assets/coppa-uisp-2026.jpeg";
import { HOME_KICKOFF, type Competition } from "@/data/season";
import { nextMatch } from "@/lib/season";
import { NextMatchCard } from "./NextMatchCard";

interface HeroSectionProps {
  competition: Competition;
  today: Date;
}

/** Apertura: foto della coppa e, accanto, nome e prossima partita. */
export const HeroSection = ({ competition, today }: HeroSectionProps) => (
  <section className="mx-auto flex max-w-[1440px] flex-col gap-4 px-6 md:flex-row md:flex-wrap md:items-stretch md:gap-8 md:px-16 md:pt-8">
    <div className="relative order-last h-[280px] min-w-0 overflow-hidden rounded-2xl bg-falco-card md:order-first md:h-auto md:min-h-[640px] md:flex-[7_1_560px]">
      <img
        src={coppaUisp}
        alt="La squadra festeggia con la Coppa UISP Rovigo 2025/26 sul parquet della palestra"
        width={1200}
        height={1600}
        // React 18 non conosce ancora fetchPriority: l'attributo HTML va scritto in minuscolo
        {...{ fetchpriority: "high" }}
        className="absolute inset-0 h-full w-full object-cover object-[50%_40%] md:object-[50%_42%]"
      />
      <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 rounded-[8px] bg-[rgba(19,18,18,.86)] px-3 py-2 text-xs leading-4 md:bottom-5 md:left-5 md:right-auto md:text-[13px] md:leading-[18px]">
        <Trophy aria-hidden="true" className="hidden h-4 w-4 shrink-0 text-falco-pink md:block" strokeWidth={1.5} />
        <span>
          Campioni Coppa UISP Rovigo 2025/26 · finale vinta <span className="whitespace-nowrap">7–4</span>
        </span>
      </div>
    </div>

    <div className="flex min-w-0 flex-col gap-5 md:flex-[5_1_420px] md:gap-6">
      <div className="pt-6 md:pt-0">
        <h1 className="m-0 font-display text-[72px] font-normal leading-[64px] tracking-normal md:text-[136px] md:leading-[112px]">
          Il Falco
        </h1>
        <p className="mt-2 max-w-[34rem] text-[15px] leading-[22px] text-falco-soft md:mt-4 md:text-lg md:leading-7">
          {`Calcio a 5 amatoriale a Rovigo, nel circuito UISP. In casa giochiamo il lunedì alle ${HOME_KICKOFF} a San Martino di Venezze.`}
        </p>
      </div>
      <NextMatchCard match={nextMatch(competition.matches, today)} today={today} competitionTitle={competition.title} />
    </div>
  </section>
);
