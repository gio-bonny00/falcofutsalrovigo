import { ConsentGate } from "@/components/ConsentGate";

/**
 * Feed Instagram incorporato, dietro il consenso iubenda ("Esperienza").
 * Nascosto: si attiva da HIDDEN_SECTIONS.instagramFeed.
 */
export const InstagramFeed = () => (
  <div className="overflow-hidden rounded-xl shadow-hairline">
    <ConsentGate
      serviceName="Instagram"
      description="Per vedere il feed di Instagram (Meta) accetta i cookie della categoria «Esperienza» nelle preferenze cookie."
      minHeight="480px"
    >
      <iframe
        src="https://www.instagram.com/falcofutsalrovigo/embed"
        className="w-full"
        style={{ minHeight: "480px", border: "none" }}
        title="Falco Futsal Rovigo Instagram"
        loading="lazy"
      />
    </ConsentGate>
  </div>
);
