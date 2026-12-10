import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import { STANDINGS_GOLD_2526 } from "@/data/season";
import { FixturesSection } from "@/components/home/FixturesSection";
import { Standings2526 } from "@/components/home/hidden/Standings2526";
import { HIDDEN_SECTIONS } from "@/config/sections";

const today = new Date(2026, 11, 10);
const TUTTOCAMPO = "https://www.tuttocampo.it/Veneto/AmatoriUISP/GironeBCalcioa5GoldenRovigo/Classifica";

describe("FixturesSection", () => {
  it("tabella 2026/27", () => {
    render(<FixturesSection today={today} />);
    expect(document.getElementById("partite")).not.toBeNull();
    const table = within(screen.getByRole("table"));
    for (const h of ["Data", "Casa", "Risultato", "Ospiti", "Luogo"]) {
      expect(table.getByRole("columnheader", { name: h })).toBeInTheDocument();
    }
    expect(table.getByText("7 – 5")).toBeInTheDocument();
    expect(table.getByText("Rinviata")).toBeInTheDocument();
    expect(table.getByText("data da definire")).toBeInTheDocument();
    expect(table.getByText("recupero 1ª giornata")).toBeInTheDocument();
    expect(table.getByText("prossima")).toBeInTheDocument();
    expect(table.getByText("Atl. Contarina").closest("tr")).toHaveAttribute("data-next", "true");
  });

  it("scheda 2025/26", () => {
    render(<FixturesSection today={today} />);
    fireEvent.mouseDown(screen.getByRole("tab", { name: "2025/26" }));
    expect(screen.getAllByRole("table")).toHaveLength(2);
    expect(screen.getByRole("heading", { level: 3, name: "Campionato Gold" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Coppa UISP Rovigo" })).toBeInTheDocument();
    const draw = screen.getByText("5 – 5").closest("tr") as HTMLElement;
    expect(within(draw).getByRole("img", { name: "Pareggio" })).toBeInTheDocument();
    expect(screen.getByText("semifinale, andata")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "classifica su Tuttocampo" })).toHaveAttribute("href", TUTTOCAMPO);
  });

  it("classifica nascosta ma pronta", () => {
    expect(HIDDEN_SECTIONS.standings2526).toBe(false);
    const { unmount } = render(<FixturesSection today={today} />);
    fireEvent.mouseDown(screen.getByRole("tab", { name: "2025/26" }));
    expect(screen.queryByText("Classifica Campionato Gold")).toBeNull();
    unmount();

    const shown = render(<FixturesSection today={today} showStandings />);
    fireEvent.mouseDown(screen.getByRole("tab", { name: "2025/26" }));
    expect(screen.getByText("Classifica Campionato Gold")).toBeInTheDocument();
    shown.unmount();

    const { container } = render(<Standings2526 rows={STANDINGS_GOLD_2526} />);
    expect(container.querySelectorAll("tbody tr")).toHaveLength(8);
    expect(screen.getByText("Falco C5").closest("tr")).toHaveAttribute("data-falco", "true");
    expect(screen.getByRole("link", { name: "Classifica completa su Tuttocampo →" })).toHaveAttribute("href", TUTTOCAMPO);
  });

  it("lista mobile", () => {
    render(<FixturesSection today={today} />);
    const list = within(screen.getByTestId("fixtures-list"));
    expect(list.getByText("Prossima")).toBeInTheDocument();
    expect(list.getByText("Rinviata · data da definire · SM Venezze")).toBeInTheDocument();
    expect(list.queryByText("Arquà Polesine")).toBeNull();
    fireEvent.click(list.getByRole("button", { name: "Mostra le 6 partite giocate" }));
    expect(list.getByText("Arquà Polesine")).toBeInTheDocument();
  });
});
