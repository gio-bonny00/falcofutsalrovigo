import { FixturesSection } from "@/components/home/FixturesSection";
import { HeroSection } from "@/components/home/HeroSection";
import { LatestResults } from "@/components/home/LatestResults";
import { SeasonStrip } from "@/components/home/SeasonStrip";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SponsorsSection } from "@/components/home/SponsorsSection";
import { TeamSection } from "@/components/home/TeamSection";
import { VenueSocialSection } from "@/components/home/VenueSocialSection";
import { SEASON_2627 } from "@/data/season";

/**
 * Homepage. I contenuti delle partite stanno in src/data/season.ts;
 * i contenuti nascosti (carosello, feed, mappa, classifica 2025/26) si accendono da src/config/sections.ts.
 */
const Index = () => {
  const today = new Date();
  return (
    <div className="min-h-screen bg-falco-page text-falco-text">
      <SiteHeader />
      <main id="top">
        <HeroSection competition={SEASON_2627} today={today} />

        <section aria-labelledby="ris" className="mx-auto max-w-[1440px] px-6 pt-10 md:px-16 md:pt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 id="ris" className="text-[22px] font-medium leading-7 md:text-[28px] md:leading-9">
              Ultimi risultati
            </h2>
            <a
              href="#partite"
              className="text-[13px] text-falco-soft transition-colors duration-150 ease-falco hover:text-falco-text md:text-sm"
            >
              <span className="md:hidden">Tutte →</span>
              <span className="hidden md:inline">Calendario completo →</span>
            </a>
          </div>
          <LatestResults matches={SEASON_2627.matches} falcoName={SEASON_2627.falcoName} />
          <SeasonStrip matches={SEASON_2627.matches} today={today} title="La stagione 2026/27" />
        </section>

        <FixturesSection today={today} />
        <TeamSection />
        <SponsorsSection />
        <VenueSocialSection matches={SEASON_2627.matches} />
      </main>
      <SiteFooter />
    </div>
  );
};

export default Index;
