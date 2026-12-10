import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, within, waitFor, act } from "@testing-library/react";
import { SiteHeader } from "@/components/home/SiteHeader";
import { NAV_LINKS } from "@/config/site";

describe("SiteHeader", () => {
  it("mostra nome, link e Instagram", () => {
    render(<SiteHeader />);
    expect(screen.getByRole("link", { name: /Il Falco/ })).toHaveAttribute("href", "#top");
    for (const l of NAV_LINKS) {
      expect(screen.getByRole("link", { name: l.label })).toHaveAttribute("href", l.href);
    }
    expect(NAV_LINKS.map((l) => l.href)).toEqual(["#partite", "#squadra", "#sponsor", "#dove"]);
    expect(screen.getByRole("link", { name: "Instagram" })).toHaveAttribute(
      "href",
      "https://www.instagram.com/falcofutsalrovigo/",
    );
  });

  it("il menu mobile apre gli stessi link", () => {
    render(<SiteHeader />);
    fireEvent.click(screen.getByRole("button", { name: "Apri il menu" }));
    expect(within(screen.getByRole("dialog")).getByRole("link", { name: "Dove giochiamo" })).toHaveAttribute(
      "href",
      "#dove",
    );
  });

  // Rilievo della revisione: tornando sul bottone in cima, il browser riportava la pagina in alto.
  it("un link del menu chiude il pannello senza riportare il focus sul bottone in cima", async () => {
    render(<SiteHeader />);
    const trigger = screen.getByRole("button", { name: "Apri il menu" });
    fireEvent.click(trigger);
    fireEvent.click(within(screen.getByRole("dialog")).getByRole("link", { name: "Sponsor" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await act(() => new Promise((r) => setTimeout(r, 20)));
    expect(document.activeElement).not.toBe(trigger);
  });

  it("chiudendo con Esc il focus torna al bottone del menu", async () => {
    render(<SiteHeader />);
    const trigger = screen.getByRole("button", { name: "Apri il menu" });
    trigger.focus();
    fireEvent.click(trigger);
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await act(() => new Promise((r) => setTimeout(r, 20)));
    expect(document.activeElement).toBe(trigger);
  });
});
