import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { HOME_VENUE, SEASON_2627 } from "@/data/season";
import { VenueSocialSection } from "@/components/home/VenueSocialSection";
import { SiteFooter } from "@/components/home/SiteFooter";

describe("VenueSocialSection", () => {
  beforeEach(() => {
    delete window._iub;
  });

  it("dove giochiamo", () => {
    const { container } = render(<VenueSocialSection matches={SEASON_2627.matches} showMap={false} showFeed={false} />);
    expect(document.getElementById("dove")).not.toBeNull();
    expect(screen.getByText(HOME_VENUE.label)).toBeInTheDocument();
    expect(screen.getByText(HOME_VENUE.address)).toBeInTheDocument();
    expect(screen.getByText("In trasferta quest'anno si gioca ad Ariano, a Lusia e a Rosolina")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Apri in Google Maps" })).toHaveAttribute("href", HOME_VENUE.mapsUrl);
    expect(container.querySelector("iframe")).toBeNull();
  });

  it("instagram", () => {
    render(<VenueSocialSection matches={SEASON_2627.matches} />);
    expect(screen.getByRole("heading", { name: "@falcofutsalrovigo" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Seguici su Instagram" })).toHaveAttribute(
      "href",
      "https://www.instagram.com/falcofutsalrovigo/",
    );
  });

  it("embed nascosti ma pronti", () => {
    const hidden = render(<VenueSocialSection matches={SEASON_2627.matches} showMap={false} showFeed={false} />);
    expect(screen.queryByText("Contenuto esterno (Instagram) bloccato")).toBeNull();
    expect(screen.queryByText("Contenuto esterno (OpenStreetMap) bloccato")).toBeNull();
    hidden.unmount();

    render(<VenueSocialSection matches={SEASON_2627.matches} showMap showFeed />);
    expect(screen.getByText("Contenuto esterno (Instagram) bloccato")).toBeInTheDocument();
    expect(screen.getByText("Contenuto esterno (OpenStreetMap) bloccato")).toBeInTheDocument();
  });
});

describe("SiteFooter", () => {
  it("footer", () => {
    const openPreferences = vi.fn();
    window._iub = { cs: { api: { openPreferences } } };
    render(<SiteFooter />);
    expect(screen.getByText(`© ${new Date().getFullYear()} Il Falco Futsal Rovigo`)).toBeInTheDocument();
    for (const name of ["Privacy policy", "Cookie policy"]) {
      const link = screen.getByRole("link", { name });
      expect(link).toHaveClass("iubenda-noiframe");
      expect(link).toHaveClass("iubenda-embed");
    }
    fireEvent.click(screen.getByRole("button", { name: "Preferenze cookie" }));
    expect(openPreferences).toHaveBeenCalledTimes(1);
  });
});
