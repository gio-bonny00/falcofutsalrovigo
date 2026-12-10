import { ConsentGate } from "@/components/ConsentGate";

/**
 * Mappa OpenStreetMap della palestra, dietro il consenso iubenda ("Esperienza").
 * Nascosta: si attiva da HIDDEN_SECTIONS.venueMap.
 */
export const VenueMap = () => (
  <div className="overflow-hidden rounded-xl shadow-hairline">
    <ConsentGate
      serviceName="OpenStreetMap"
      description="Per vedere la mappa interattiva di OpenStreetMap accetta i cookie della categoria «Esperienza» nelle preferenze cookie."
      minHeight="350px"
    >
      <iframe
        src="https://www.openstreetmap.org/export/embed.html?bbox=11.866342%2C45.128345%2C11.870342%2C45.130345&layer=mapnik&marker=45.129345%2C11.868342"
        style={{ border: "none", width: "100%", height: "350px" }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Mappa della palestra in Piazzale Sandro Pertini 1, San Martino di Venezze"
      />
    </ConsentGate>
  </div>
);
