import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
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
});
