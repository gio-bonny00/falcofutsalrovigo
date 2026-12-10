import { MapPin } from "lucide-react";
import { HOME_VENUE, type Match } from "@/data/season";
import { daysUntil, formatLong, relativeDay } from "@/lib/season";
import { TeamBadge } from "./TeamBadge";

interface NextMatchCardProps {
  match: Match | null;
  today: Date;
  competitionTitle: string;
}

const btnPrimary =
  "flex h-11 items-center rounded-[10px] bg-falco-text px-5 text-[15px] font-medium text-falco-page shadow-btn-top transition-colors duration-150 ease-falco hover:bg-white hover:text-falco-page";
const btnSecondary =
  "flex h-11 items-center rounded-[10px] bg-falco-raised px-5 text-[15px] font-medium shadow-hairline-btn transition-colors duration-150 ease-falco hover:bg-[#2c2a28]";

const Side = ({ name, isFalco, role }: { name: string; isFalco: boolean; role: string }) => (
  <div className="flex flex-col items-center gap-1.5 text-center md:gap-2">
    <TeamBadge name={name} isFalco={isFalco} size="md" />
    <span className="text-[13px] font-medium leading-4 md:text-[15px] md:leading-5">{name}</span>
    <span className="hidden text-xs leading-4 text-falco-muted md:block">{role}</span>
  </div>
);

/** Il "tabellone" della prossima partita. */
export const NextMatchCard = ({ match, today, competitionTitle }: NextMatchCardProps) => (
  <article
    aria-label="Prossima partita"
    className="flex flex-1 flex-col rounded-2xl bg-falco-card p-5 shadow-hairline md:p-7"
  >
    <div className="flex items-baseline justify-between gap-3">
      <span className="text-[13px] font-medium text-falco-soft md:text-sm">Prossima partita</span>
      <span className="hidden text-[13px] text-falco-muted md:inline">{competitionTitle}</span>
    </div>

    {match ? (
      <>
        <div className="mt-0.5 text-lg font-medium leading-[26px] md:mt-2 md:text-2xl md:leading-8">
          {formatLong(match.date)}{" "}
          <span className="text-[15px] font-normal text-falco-muted md:text-lg">
            {`· ${relativeDay(daysUntil(match.date, today))}`}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 md:mt-7 md:gap-4">
          <Side name={match.home} isFalco={match.falco === "home"} role="In casa" />
          <div className="flex flex-col items-center">
            <span className="font-display text-[56px] leading-[52px] tabular-nums tracking-normal md:text-[80px] md:leading-[72px]">
              {match.kickoff ?? "–"}
            </span>
            <span className="text-[11px] leading-[14px] text-falco-muted md:text-xs md:leading-4">
              {match.kickoff ? "calcio d'inizio" : "orario da definire"}
            </span>
          </div>
          <Side name={match.away} isFalco={match.falco === "away"} role="Ospite" />
        </div>

        <div className="mt-4 flex items-start gap-2 text-[13px] leading-[18px] text-falco-soft md:mt-auto md:items-center md:pt-6 md:text-sm">
          <MapPin aria-hidden="true" className="mt-px h-4 w-4 shrink-0 md:mt-0" strokeWidth={1.5} />
          {match.falco === "home"
            ? `${HOME_VENUE.label}, ${HOME_VENUE.address.split(",")[0]}`
            : match.venue}
        </div>

        <div className="mt-4 flex flex-wrap gap-3 md:mt-5">
          {match.falco === "home" && (
            <a
              href={HOME_VENUE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btnPrimary} flex-1 justify-center md:flex-none`}
            >
              Come arrivare
            </a>
          )}
          <a href="#partite" className={`${btnSecondary} hidden md:flex`}>
            Tutte le partite
          </a>
        </div>
      </>
    ) : (
      <>
        <div className="mt-2 text-lg font-medium leading-[26px] md:text-2xl md:leading-8">
          Nessuna partita in programma
        </div>
        <div className="mt-5 flex">
          <a href="#partite" className={btnSecondary}>
            Tutte le partite
          </a>
        </div>
      </>
    )}
  </article>
);
