import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HIDDEN_SECTIONS } from "@/config/sections";
import Index from "@/pages/Index";

/**
 * Guardia: la squadra ha chiesto di tenere nel codice ma non mostrare
 * carosello con video, feed Instagram, mappa e classifica 2025/26.
 * Se accendi un interruttore in src/config/sections.ts è normale che fallisca solo questo test:
 * aggiornalo insieme all'interruttore.
 */
describe("contenuti nascosti", () => {
  it("restano spenti sulla homepage", () => {
    expect(HIDDEN_SECTIONS).toEqual({ teamCarousel: false, instagramFeed: false, venueMap: false, standings2526: false });
    const { container } = render(
      <MemoryRouter>
        <Index />
      </MemoryRouter>,
    );
    expect(container.querySelectorAll("iframe")).toHaveLength(0);
    expect(container.querySelector("video")).toBeNull();
    expect(container.textContent).not.toContain("Classifica Campionato Gold");
  });
});
