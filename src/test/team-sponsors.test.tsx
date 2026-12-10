import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, within, fireEvent } from "@testing-library/react";
import { TeamSection } from "@/components/home/TeamSection";
import { SponsorsSection } from "@/components/home/SponsorsSection";

const withReducedMotion = (reduce: boolean) => {
  const original = window.matchMedia;
  window.matchMedia = ((query: string) => ({
    ...original(query),
    matches: reduce && query.includes("prefers-reduced-motion"),
  })) as typeof window.matchMedia;
  return () => {
    window.matchMedia = original;
  };
};

describe("TeamSection", () => {
  afterEach(() => vi.restoreAllMocks());

  it("squadra", () => {
    render(<TeamSection />);
    expect(document.getElementById("squadra")).not.toBeNull();
    expect(screen.getByRole("heading", { name: "La squadra" })).toBeInTheDocument();
    for (const t of ["Coppa UISP Rovigo", "2025/26", "Coppa Silver", "2023/24"]) {
      expect(screen.getByText(t)).toBeInTheDocument();
    }
    expect(screen.getByRole("link", { name: "Altre foto su Instagram →" })).toBeInTheDocument();
  });

  it("le foto sono in un carosello, senza le didascalie in campo / in casa / in trasferta", () => {
    render(<TeamSection />);
    const carousel = screen.getByRole("region", { name: "Foto della squadra" });
    expect(carousel).toHaveAttribute("aria-roledescription", "carosello");
    expect(within(carousel).getAllByRole("img")).toHaveLength(3);
    expect(within(carousel).getAllByRole("button", { name: /^Vai alla foto \d$/ })).toHaveLength(3);
    for (const caption of ["In campo", "In casa", "In trasferta"]) {
      expect(screen.queryByText(caption)).toBeNull();
    }
  });

  it("il carosello scorre da solo e si può mettere in pausa", () => {
    render(<TeamSection />);
    fireEvent.click(screen.getByRole("button", { name: "Metti in pausa le foto" }));
    expect(screen.getByRole("button", { name: "Fai scorrere le foto" })).toBeInTheDocument();
  });

  it("accanto al carosello c'è il video, muto e in loop, con il suo bottone pausa", () => {
    const pause = vi.spyOn(HTMLMediaElement.prototype, "pause");
    const { container } = render(<TeamSection />);
    const video = container.querySelector("video")!;
    expect(video).toHaveAttribute("aria-label", "Video della squadra in campo");
    expect(video.muted).toBe(true);
    expect(video.loop).toBe(true);
    expect(video).toHaveAttribute("playsinline");
    expect(video.getAttribute("poster")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Metti in pausa il video" }));
    expect(pause).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Riproduci il video" })).toBeInTheDocument();
  });

  it("con 'riduci movimento' attivo né foto né video partono da soli", () => {
    const restore = withReducedMotion(true);
    const play = vi.spyOn(HTMLMediaElement.prototype, "play");
    render(<TeamSection />);
    expect(screen.getByRole("button", { name: "Fai scorrere le foto" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Riproduci il video" })).toBeInTheDocument();
    expect(play).not.toHaveBeenCalled();
    restore();
  });

  it("le foto vengono prima della bacheca nell'ordine di lettura", () => {
    render(<TeamSection />);
    const photos = screen.getByRole("region", { name: "Foto della squadra" });
    const trophies = screen.getByText("Bacheca");
    expect(photos.compareDocumentPosition(trophies) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.getByRole("heading", { name: "La squadra" }).compareDocumentPosition(photos) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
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
