import { Instagram } from "lucide-react";
import { HIDDEN_SECTIONS } from "@/config/sections";
import { INSTAGRAM_URL } from "@/config/site";
import { HOME_VENUE, type Match } from "@/data/season";
import { awayVenuesLine } from "@/lib/season";
import { InstagramFeed } from "./hidden/InstagramFeed";
import { VenueMap } from "./hidden/VenueMap";

interface VenueSocialSectionProps {
  matches: Match[];
  showMap?: boolean;
  showFeed?: boolean;
}

const cardCls = "min-w-0 rounded-2xl bg-falco-card p-5 shadow-hairline md:p-8";
const h2Cls = "text-[22px] font-medium leading-7 md:text-[28px] md:leading-9";

export const VenueSocialSection = ({
  matches,
  showMap = HIDDEN_SECTIONS.venueMap,
  showFeed = HIDDEN_SECTIONS.instagramFeed,
}: VenueSocialSectionProps) => (
  <section className="mx-auto flex max-w-[1440px] flex-col gap-4 px-6 pt-10 md:flex-row md:flex-wrap md:px-16 md:pt-24">
    <div id="dove" className={`${cardCls} flex flex-wrap items-center justify-between gap-4 md:flex-[7_1_480px] md:gap-6`}>
      <div className="min-w-0">
        <h2 className={h2Cls}>Dove giochiamo</h2>
        <p className="mt-2 text-sm leading-5 text-falco-soft md:text-base md:leading-[26px]">
          <span className="block">{HOME_VENUE.label}</span>
          <span className="block">{HOME_VENUE.address}</span>
        </p>
        <p className="mt-2 text-[13px] text-falco-muted md:text-sm">{awayVenuesLine(matches)}</p>
      </div>
      <a
        href={HOME_VENUE.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-11 w-full items-center justify-center rounded-[10px] bg-falco-text px-5 text-[15px] font-medium text-falco-page shadow-btn-top transition-colors duration-150 ease-falco hover:bg-white hover:text-falco-page md:w-auto"
      >
        Apri in Google Maps
      </a>
      {showMap && (
        <div className="basis-full">
          <VenueMap />
        </div>
      )}
    </div>

    <div className={`${cardCls} flex flex-col justify-between gap-6 md:flex-[5_1_360px]`}>
      <div>
        <h2 className={h2Cls}>@falcofutsalrovigo</h2>
        <p className="mt-2 text-sm leading-5 text-falco-soft md:text-base md:leading-[26px]">Il profilo ufficiale della squadra</p>
      </div>
      {showFeed && <InstagramFeed />}
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-11 items-center justify-center gap-2 rounded-[10px] bg-falco-raised px-5 text-[15px] font-medium shadow-hairline-btn transition-colors duration-150 ease-falco hover:bg-[#2c2a28] md:self-start"
      >
        <Instagram aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
        Seguici su Instagram
      </a>
    </div>
  </section>
);
