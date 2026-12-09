import { useState, type ReactNode } from "react";
import { ShieldCheck } from "lucide-react";
import { useCookieConsent } from "@/hooks/use-cookie-consent";

interface ConsentGateProps {
  serviceName: string;
  description: string;
  minHeight?: string;
  children: ReactNode;
}

/**
 * Blocks third-party embeds until the visitor either grants consent via Iubenda
 * or explicitly chooses to load this single embed ("click to load").
 *
 * The click-to-load path is required because the Iubenda configuration may declare
 * only the strictly-necessary purpose, in which case the preferences panel offers
 * nothing to enable and the embed could otherwise never be unlocked.
 */
export const ConsentGate = ({
  serviceName,
  description,
  minHeight = "260px",
  children,
}: ConsentGateProps) => {
  const { hasConsent, openPreferences } = useCookieConsent();
  const [loadedOnClick, setLoadedOnClick] = useState(false);

  if (hasConsent || loadedOnClick) {
    return <>{children}</>;
  }

  return (
    <div
      className="flex flex-col items-center justify-center gap-4 p-6 text-center bg-card/80"
      style={{ minHeight }}
    >
      <ShieldCheck className="w-8 h-8 text-primary" />
      <div className="space-y-1.5 max-w-sm">
        <p className="text-sm font-semibold text-foreground">
          Contenuto esterno ({serviceName}) bloccato
        </p>
        <p className="text-xs text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
      <button
        type="button"
        onClick={() => setLoadedOnClick(true)}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 transition-opacity"
      >
        Carica contenuto
      </button>
      <button
        type="button"
        onClick={openPreferences}
        className="iubenda-cs-preferences-link text-[11px] text-muted-foreground underline underline-offset-2 hover:text-primary transition-colors"
      >
        Gestisci preferenze cookie
      </button>
    </div>
  );
};
