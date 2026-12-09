import { useCallback, useEffect, useState } from "react";

interface IubendaPreference {
  consent?: boolean;
  purposes?: Record<string, boolean>;
}

interface IubendaGlobal {
  cs?: {
    consent?: IubendaPreference;
    api?: {
      isConsentGiven?: () => boolean;
      openPreferences?: () => void;
    };
  };
}

declare global {
  interface Window {
    _iub?: IubendaGlobal;
  }
}

/**
 * iubenda purpose that covers the Instagram and OpenStreetMap widgets
 * ("Esperienza" / experience enhancement in the site's iubenda policy).
 */
const EMBEDS_PURPOSE_ID = "3";

function evaluateConsent(preference?: IubendaPreference): boolean {
  const pref = preference ?? window._iub?.cs?.consent;
  if (!pref) {
    return Boolean(window._iub?.cs?.api?.isConsentGiven?.());
  }
  if (pref.consent === true) {
    return true;
  }
  if (pref.purposes) {
    return pref.purposes[EMBEDS_PURPOSE_ID] === true;
  }
  return false;
}

/**
 * Tracks Iubenda cookie consent state and exposes a helper to reopen the preferences modal.
 */
export function useCookieConsent() {
  const [hasConsent, setHasConsent] = useState<boolean>(() => evaluateConsent());

  useEffect(() => {
    const handleConsentUpdate = (event: Event) => {
      const customEvent = event as CustomEvent<IubendaPreference | undefined>;
      setHasConsent(evaluateConsent(customEvent.detail));
    };

    window.addEventListener("iubenda-consent-updated", handleConsentUpdate);
    setHasConsent(evaluateConsent());

    return () => {
      window.removeEventListener("iubenda-consent-updated", handleConsentUpdate);
    };
  }, []);

  const openPreferences = useCallback(() => {
    window._iub?.cs?.api?.openPreferences?.();
  }, []);

  return { hasConsent, openPreferences };
}
