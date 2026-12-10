import biscaro from "@/assets/sponsor-biscaro-logo.png";
import nazza from "@/assets/sponsor-2.png";
import agenzia from "@/assets/sponsor-agenzia-logo.png";

const card = "flex items-center justify-center rounded-[14px] bg-white md:rounded-2xl";

export const SponsorsSection = () => (
  <section id="sponsor" aria-labelledby="sp" className="mx-auto max-w-[1440px] px-6 pt-10 md:px-16 md:pt-24">
    <h2 id="sp" className="text-[22px] font-medium leading-7 md:text-[28px] md:leading-9">
      Sponsor
    </h2>
    <p className="mt-1 text-[13px] text-falco-muted md:text-sm">Grazie a chi ci sostiene in questa stagione</p>
    <div className="mt-3 grid grid-cols-2 gap-2 md:mt-5 md:flex md:flex-wrap md:gap-4">
      <a
        href="https://biscaropoggio.it/"
        target="_blank"
        rel="noopener noreferrer"
        className={`${card} col-span-2 h-28 flex-col gap-2 md:h-40 md:flex-[2_1_360px] md:gap-3`}
      >
        <img src={biscaro} alt="Clinica Odontoiatrica Biscaro Poggio" loading="lazy" className="h-auto w-[180px] md:w-60" />
        <span className="text-[11px] leading-[14px] text-falco-ink md:text-xs md:leading-4">Sponsor principale</span>
      </a>
      <a
        href="https://www.nazzathebarber.it/"
        target="_blank"
        rel="noopener noreferrer"
        className={`${card} h-24 md:h-40 md:flex-[1_1_200px]`}
      >
        <img src={nazza} alt="Nazza The Barber" loading="lazy" className="h-[68px] w-auto md:h-[104px]" />
      </a>
      <div className={`${card} h-24 md:h-40 md:flex-[1_1_200px]`}>
        <img
          src={agenzia}
          alt="Agenzia Centrale pratiche auto"
          loading="lazy"
          className="h-12 w-auto brightness-0 md:h-[76px]"
        />
      </div>
    </div>
  </section>
);
