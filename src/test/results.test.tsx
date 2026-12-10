import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { SEASON_2627 } from "@/data/season";
import { LatestResults } from "@/components/home/LatestResults";
import { SeasonStrip } from "@/components/home/SeasonStrip";

const FALCO = SEASON_2627.falcoName;

describe("LatestResults", () => {
  it("quattro risultati, il più recente in evidenza", () => {
    render(<LatestResults matches={SEASON_2627.matches} falcoName={FALCO} />);
    const cards = screen.getAllByTestId("result-card");
    expect(cards).toHaveLength(4);
    expect(cards[0]).toHaveAttribute("data-featured", "true");
    expect(within(cards[0]).getByText("Lun 7 dicembre · in casa")).toBeInTheDocument();
    expect(within(cards[0]).getByText("Vinta")).toBeInTheDocument();
    expect(within(cards[1]).getByText("Ven 4 dic · recupero in trasferta")).toBeInTheDocument();
    expect(within(cards[1]).getByText("Havana Rosolina Mare")).toBeInTheDocument();
  });

  it("vista mobile a righe", () => {
    render(<LatestResults matches={SEASON_2627.matches} falcoName={FALCO} />);
    const list = screen.getByTestId("results-list");
    expect(within(list).getByText("Punteggio dell'Atletico Roverdicrè sempre a sinistra")).toBeInTheDocument();
    const row = within(list).getByText("Rovigo Calcio 5").closest("[data-testid='result-row']") as HTMLElement;
    expect(row.textContent).toContain("4 – 7");
  });

  it("meno di quattro partite giocate", () => {
    const few = SEASON_2627.matches.filter((m) => m.id === "2627-02" || m.id === "2627-03");
    render(<LatestResults matches={few} falcoName={FALCO} />);
    expect(screen.getAllByTestId("result-card")).toHaveLength(2);
  });
});

describe("SeasonStrip", () => {
  it("striscia e bilancio", () => {
    render(<SeasonStrip matches={SEASON_2627.matches} today={new Date(2026, 11, 10)} title="La stagione 2026/27" />);
    expect(screen.getByText("6 giocate · 4 vinte · 2 perse · gol 38–29")).toBeInTheDocument();
    const bars = within(screen.getByTestId("strip-bars"));
    expect(bars.getAllByRole("img", { name: "Vinta" })).toHaveLength(4);
    const last = bars.getAllByRole("img").at(-1)!;
    expect(last).toHaveAccessibleName("Rinviata");
    expect(last.parentElement!.textContent).toBe("Loreo");
  });
});
