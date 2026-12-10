/**
 * Contenuti che esistono nel codice ma non compaiono sulla homepage.
 * Metti `true` per mostrarli di nuovo:
 * - teamCarousel: carosello con video e foto al posto del muro di foto (sezione "La squadra")
 * - instagramFeed: feed Instagram incorporato nella card Instagram (dietro consenso iubenda)
 * - venueMap: mappa OpenStreetMap nella card "Dove giochiamo" (dietro consenso iubenda)
 * - standings2526: classifica completa del Campionato Gold 2025/26 nella scheda 2025/26
 */
export const HIDDEN_SECTIONS: Record<"teamCarousel" | "instagramFeed" | "venueMap" | "standings2526", boolean> = {
  teamCarousel: false,
  instagramFeed: false,
  venueMap: false,
  standings2526: false,
};
