import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import { STANDINGS_GOLD_2526 } from "@/data/season";
import { FixturesSection } from "@/components/home/FixturesSection";
import { Standings2526 } from "@/components/home/hidden/Standings2526";

const today = new Date(2026, 11, 10);
const TUTTOCAMPO = "https://www.tuttocampo.it/Veneto/AmatoriUISP/GironeBCalcioa5GoldenRovigo/Classifica";

describe("FixturesSection", () => {
  it("tabella 2026/27", () => {
    render(<FixturesSection today={today} showStandings={false} />);
    expect(document.getElementById("partite")).not.toBeNull();
    const table = within(screen.getByRole("table", { name: "Campionato UISP 2026/27" }));
    for (const h of ["Data", "Casa", "Risultato", "Ospiti", "Luogo"]) {
      expect(table.getByRole("columnheader", { name: h })).toBeInTheDocument();
    }
    expect(table.getByText("7 – 5")).toBeInTheDocument();
    expect(table.getByText("Rinviata")).toBeInTheDocument();
    expect(table.getByText("data da definire")).toBeInTheDocument();
    expect(table.getByText("recupero 1ª giornata")).toBeInTheDocument();
    expect(table.getByText("prossima")).toBeInTheDocument();
    expect(table.getByText("Atletico Contarina").closest("tr")).toHaveAttribute("data-next", "true");
  });

  it("classifica 2026/27 accanto al calendario", () => {
    render(<FixturesSection today={today} showStandings={false} />);
    const box = screen.getByRole("region", { name: "Classifica" });
    expect(within(box).getByText("Girone di qualificazione · aggiornata al 10 dicembre")).toBeInTheDocument();
    expect(box.querySelectorAll("tbody tr")).toHaveLength(13);
    const falco = within(box).getByText("Atletico Roverdicrè").closest("tr")!;
    expect(falco).toHaveAttribute("data-falco", "true");
    expect(within(falco).getByText("12")).toBeInTheDocument();
    expect(within(box).getByRole("link", { name: "Classifica completa su Tuttocampo →" })).toHaveAttribute(
      "href",
      "https://www.tuttocampo.it/Veneto/AmatoriUISP/GironeUnicoCalcioa5Rovigo",
    );
    expect(within(box).getByText("Promozione")).toBeInTheDocument();
  });

  it("scheda 2025/26", () => {
    render(<FixturesSection today={today} showStandings={false} />);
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
    const { unmount } = render(<FixturesSection today={today} showStandings={false} />);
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
    render(<FixturesSection today={today} showStandings={false} />);
    const list = within(screen.getByTestId("fixtures-list"));
    expect(list.getByText("Prossima")).toBeInTheDocument();
    expect(list.getByText("Rinviata · data da definire · SM Venezze")).toBeInTheDocument();
    expect(list.queryByText("Arquà Polesine")).toBeNull();
    fireEvent.click(list.getByRole("button", { name: "Mostra le 6 partite giocate" }));
    expect(list.getByText("Arquà Polesine")).toBeInTheDocument();
  });
});
