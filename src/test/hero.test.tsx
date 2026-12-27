import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { SEASON_2627, HOME_VENUE } from "@/data/season";
import { HeroSection } from "@/components/home/HeroSection";

const at = (y: number, mo: number, d: number, h = 10) => new Date(y, mo - 1, d, h);

describe("HeroSection", () => {
  it("mostra la prossima partita", () => {
    render(<HeroSection competition={SEASON_2627} today={at(2026, 12, 10)} />);
    expect(screen.getByText("Lunedì 14 dicembre")).toBeInTheDocument();
    expect(screen.getByText("· tra 4 giorni")).toBeInTheDocument();
    expect(screen.getByText("21:30")).toBeInTheDocument();
    expect(screen.getByText("Atletico Roverdicrè")).toBeInTheDocument();
    expect(screen.getByText("Atletico Contarina")).toBeInTheDocument();
    expect(screen.getByText("In casa")).toBeInTheDocument();
    expect(screen.getByText("Ospite")).toBeInTheDocument();
    expect(screen.getByText("Campionato UISP 2026/27")).toBeInTheDocument();
    expect(screen.getByText("Palestra di San Martino di Venezze, Piazzale Sandro Pertini 1")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Come arrivare" })).toHaveAttribute("href", HOME_VENUE.mapsUrl);
    expect(screen.getByRole("link", { name: "Tutte le partite" })).toHaveAttribute("href", "#partite");
  });

  it("il sottotitolo dice l'orario delle partite in casa", () => {
    render(<HeroSection competition={SEASON_2627} today={at(2026, 12, 10)} />);
    expect(screen.getByText(/In casa giochiamo il lunedì alle 21:30 a San Martino di Venezze/)).toBeInTheDocument();
  });

  it("il giorno della partita dice oggi", () => {
    render(<HeroSection competition={SEASON_2627} today={at(2026, 12, 14)} />);
    expect(screen.getByText("· oggi")).toBeInTheDocument();
  });

  it("stagione finita", () => {
    render(<HeroSection competition={SEASON_2627} today={at(2027, 2, 9)} />);
    expect(screen.getByText("Nessuna partita in programma")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Tutte le partite" })).toBeInTheDocument();
    expect(screen.queryByText("calcio d'inizio")).toBeNull();
  });

  it("foto e titolo", () => {
    render(<HeroSection competition={SEASON_2627} today={at(2026, 12, 10)} />);
    expect(screen.getByRole("heading", { level: 1, name: "Il Falco" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Coppa UISP/ })).toBeInTheDocument();
    const chip = screen.getByText(/^Campioni Coppa UISP Rovigo 2025\/26/);
    expect(chip.textContent).toBe("Campioni Coppa UISP Rovigo 2025/26 · finale vinta 7–4");
  });
});
