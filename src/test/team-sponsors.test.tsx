import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { TeamSection } from "@/components/home/TeamSection";
import { SponsorsSection } from "@/components/home/SponsorsSection";
import { TeamMediaCarousel } from "@/components/home/hidden/TeamMediaCarousel";

describe("TeamSection", () => {
  it("squadra", () => {
    render(<TeamSection showCarousel={false} />);
    expect(document.getElementById("squadra")).not.toBeNull();
    expect(screen.getByRole("heading", { name: "La squadra" })).toBeInTheDocument();
    for (const caption of ["In campo", "In casa", "In trasferta"]) {
      expect(screen.getByText(caption).closest("figure")!.querySelector("img")).not.toBeNull();
    }
    for (const t of ["Coppa UISP Rovigo", "2025/26", "Coppa Silver", "2023/24"]) {
      expect(screen.getByText(t)).toBeInTheDocument();
    }
    expect(screen.getByRole("link", { name: "Altre foto su Instagram →" })).toBeInTheDocument();
  });

  // Rilievo della revisione: su mobile il mockup mette le foto prima della bacheca.
  it("le foto vengono prima della bacheca nell'ordine di lettura", () => {
    render(<TeamSection showCarousel={false} />);
    const photos = screen.getByText("In campo");
    const trophies = screen.getByText("Bacheca");
    expect(photos.compareDocumentPosition(trophies) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.getByRole("heading", { name: "La squadra" }).compareDocumentPosition(photos) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("carosello nascosto ma pronto", () => {
    const hidden = render(<TeamSection showCarousel={false} />);
    expect(hidden.container.querySelector("video")).toBeNull();
    hidden.unmount();

    const shown = render(<TeamSection showCarousel />);
    expect(shown.container.querySelector("video")).not.toBeNull();
    expect(screen.getByRole("button", { name: "Attiva audio" })).toBeInTheDocument();
    shown.unmount();

    render(<TeamMediaCarousel />);
    expect(screen.getAllByRole("img")).toHaveLength(3);
    expect(screen.getAllByRole("button", { name: /^Vai al media \d$/ })).toHaveLength(4);
  });
});

describe("SponsorsSection", () => {
  it("sponsor", () => {
    render(<SponsorsSection />);
    expect(document.getElementById("sponsor")).not.toBeNull();
    expect(screen.getByRole("img", { name: "Clinica Odontoiatrica Biscaro Poggio" }).closest("a")).toHaveAttribute(
      "href",
      "https://biscaropoggio.it/",
    );
    expect(screen.getByText("Sponsor principale")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Nazza The Barber" }).closest("a")).toHaveAttribute(
      "href",
      "https://www.nazzathebarber.it/",
    );
    expect(screen.getByRole("img", { name: "Agenzia Centrale pratiche auto" }).closest("a")).toBeNull();
  });
});
