import { Trophy } from "lucide-react";
import { INSTAGRAM_URL } from "@/config/site";
import { cn } from "@/lib/utils";
import { TeamPhotoCarousel } from "./TeamPhotoCarousel";
import { TeamVideo } from "./TeamVideo";

const TROPHIES = [
  { name: "Coppa UISP Rovigo", season: "2025/26", latest: true },
  { name: "Coppa Silver", season: "2023/24", latest: false },
];

export const TeamSection = () => (
  <section
    id="squadra"
    aria-labelledby="sq"
    className="mx-auto grid max-w-[1440px] gap-4 px-6 pt-10 md:px-16 md:pt-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:grid-rows-[auto_1fr] lg:gap-x-8 lg:gap-y-0"
  >
    <div className="min-w-0">
      <h2 id="sq" className="text-[22px] font-medium leading-7 md:text-[28px] md:leading-9">
        La squadra
      </h2>
      <p className="mt-2 max-w-[30rem] text-[15px] leading-[22px] text-falco-soft md:mt-4 md:text-base md:leading-[26px]">
        Il Falco è una squadra di calcio a 5 amatoriale di Rovigo, cresciuta come una famiglia attorno alla stessa
        passione. Giochiamo nel circuito UISP con le maglie rosa e il falco sul petto.
      </p>
    </div>

    <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
      {/* Carosello e video affiancati: con 4fr/3fr le proporzioni 3:4 e 9:16 hanno la stessa altezza */}
      <div className="grid grid-cols-1 gap-2 md:grid-cols-[minmax(0,4fr)_minmax(0,3fr)] md:gap-4">
        <TeamPhotoCarousel />
        <TeamVideo />
      </div>
    </div>

    <div className="flex min-w-0 flex-col lg:col-start-1 lg:row-start-2">
      <div className="mt-2 text-sm font-medium md:mt-8">Bacheca</div>
      <ul className="mt-2 border-t border-falco-line">
        {TROPHIES.map((t) => (
          <li key={t.name} className="flex items-center gap-3 border-b border-falco-line py-3 text-sm md:text-[15px]">
            <Trophy
              aria-hidden="true"
              className={cn("h-4 w-4 shrink-0", t.latest ? "text-falco-pink" : "text-falco-muted")}
              strokeWidth={1.5}
            />
            <span className="flex-1">{t.name}</span>
            <span className="text-sm text-falco-muted">{t.season}</span>
          </li>
        ))}
      </ul>
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 text-sm text-falco-soft transition-colors duration-150 ease-falco hover:text-falco-text"
      >
        Altre foto su Instagram →
      </a>
    </div>
  </section>
);
