import { useRef } from "react";
import { Instagram, Menu } from "lucide-react";
import crest from "@/assets/atletico-roverdicre-logo.png";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { INSTAGRAM_URL, NAV_LINKS } from "@/config/site";

export const SiteHeader = () => {
  // Dopo un link del menu non si riporta il focus sul bottone in cima:
  // il browser scorrerebbe di nuovo in alto annullando il salto alla sezione.
  const navigating = useRef(false);
  return (
    <header className="sticky top-0 z-40 border-b border-falco-line bg-falco-page lg:static">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center gap-8 pl-6 pr-4 md:h-16 md:px-16">
        <a href="#top" className="flex items-center gap-3">
          <img
            src={crest}
            alt="Stemma Atletico Roverdicrè, il falco"
            width={30}
            height={36}
            className="h-[31px] w-[26px] object-contain md:h-9 md:w-[30px]"
          />
          <span className="whitespace-nowrap text-base font-semibold leading-5 md:text-[17px]">
            Il Falco <span className="font-normal text-falco-muted">Futsal Rovigo</span>
          </span>
        </a>

        <nav aria-label="Principale" className="ml-auto hidden gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="whitespace-nowrap rounded-[8px] px-3 py-2 text-sm text-falco-soft transition-colors duration-150 ease-falco hover:text-falco-text"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden h-9 items-center gap-2 whitespace-nowrap rounded-[8px] bg-falco-raised px-4 text-sm font-medium shadow-hairline-btn transition-colors duration-150 ease-falco hover:bg-[#2c2a28] lg:flex"
        >
          <Instagram aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
          Instagram
        </a>

        <Sheet>
          <SheetTrigger
            aria-label="Apri il menu"
            className="ml-auto flex h-11 w-11 items-center justify-center rounded-[10px] text-falco-soft lg:hidden"
          >
            <Menu aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
          </SheetTrigger>
          <SheetContent
            side="right"
            className="border-falco-line bg-falco-page text-falco-text"
            onOpenAutoFocus={() => {
              navigating.current = false;
            }}
            onCloseAutoFocus={(e) => {
              if (navigating.current) e.preventDefault();
            }}
          >
            <SheetTitle className="text-base font-semibold text-falco-text">Il Falco</SheetTitle>
            <nav aria-label="Menu" className="mt-6 flex flex-col gap-1">
              {NAV_LINKS.map((l) => (
                <SheetClose asChild key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => (navigating.current = true)}
                    className="rounded-[8px] px-3 py-3 text-[15px] text-falco-soft hover:text-falco-text"
                  >
                    {l.label}
                  </a>
                </SheetClose>
              ))}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex h-11 items-center justify-center gap-2 rounded-[10px] bg-falco-raised text-[15px] font-medium shadow-hairline-btn"
              >
                <Instagram aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
                Instagram
              </a>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};
