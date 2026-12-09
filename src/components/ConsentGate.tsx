import type { ReactNode } from "react";
import { ShieldCheck } from "lucide-react";
import { useCookieConsent } from "@/hooks/use-cookie-consent";

interface ConsentGateProps {
  serviceName: string;
  description: string;
  minHeight?: string;
  children: ReactNode;
}

/**
 * Blocks third-party embeds until the visitor accepts the "Esperienza" purpose via iubenda
 * (from the banner or the preferences panel opened by the button below).
 */
export const ConsentGate = ({
  serviceName,
  description,
  minHeight = "260px",
  children,
}: ConsentGateProps) => {
  const { hasConsent, openPreferences } = useCookieConsent();

  if (hasConsent) {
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
        onClick={openPreferences}
        className="iubenda-cs-preferences-link inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 transition-opacity"
      >
        Gestisci preferenze cookie
      </button>
    </div>
  );
};
