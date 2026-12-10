import crest from "@/assets/atletico-roverdicre-logo.png";
import { useCookieConsent } from "@/hooks/use-cookie-consent";

const link = "text-falco-muted transition-colors duration-150 ease-falco hover:text-falco-text";

export const SiteFooter = () => {
  const { openPreferences } = useCookieConsent();
  return (
    <footer className="mt-10 border-t border-falco-line md:mt-24">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-8 gap-y-3 px-6 pb-8 pt-6 text-xs text-falco-muted md:px-16 md:pb-10 md:pt-8 md:text-[13px]">
        <span className="flex items-center gap-3 text-falco-soft">
          <img src={crest} alt="" className="h-[29px] w-6 object-contain" />
          {`© ${new Date().getFullYear()} Il Falco Futsal Rovigo`}
        </span>
        <span className="flex flex-wrap gap-4 md:ml-auto md:gap-6">
          <a
            href="https://www.iubenda.com/privacy-policy/27942929"
            className={`iubenda-black iubenda-noiframe iubenda-embed ${link}`}
            title="Privacy policy"
          >
            Privacy policy
          </a>
          <a
            href="https://www.iubenda.com/privacy-policy/27942929/cookie-policy"
            className={`iubenda-black iubenda-noiframe iubenda-embed ${link}`}
            title="Cookie policy"
          >
            Cookie policy
          </a>
          <button type="button" onClick={openPreferences} className={`iubenda-cs-preferences-link cursor-pointer ${link}`}>
            Preferenze cookie
          </button>
        </span>
      </div>
    </footer>
  );
};
