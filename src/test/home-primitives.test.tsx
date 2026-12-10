import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { SEASON_2627 } from "@/data/season";
import { OutcomeSquare } from "@/components/home/OutcomeSquare";
import { MatchScore } from "@/components/home/MatchScore";
import { TeamBadge } from "@/components/home/TeamBadge";

const m = (id: string) => SEASON_2627.matches.find((x) => x.id === id)!;

describe("primitivi della homepage", () => {
  it("OutcomeSquare espone l'esito ai lettori di schermo", () => {
    const { unmount } = render(<OutcomeSquare kind="V" />);
    expect(screen.getByRole("img", { name: "Vinta" })).toBeInTheDocument();
    unmount();
    render(<OutcomeSquare kind="postponed" />);
    expect(screen.getByRole("img", { name: "Rinviata" })).toBeInTheDocument();
  });

  it("MatchScore colora solo i gol del Falco vincente", () => {
    const { container, unmount } = render(<MatchScore match={m("2627-04")} />);
    expect(screen.getByText("4")).toHaveClass("text-falco-pink");
    expect(container.textContent).toBe("3 – 4");
    unmount();

    const lost = render(<MatchScore match={m("2627-05")} />);
    expect(lost.container.querySelector(".text-falco-pink")).toBeNull();
    lost.unmount();

    const first = render(<MatchScore match={m("2627-04")} order="falco-first" />);
    expect(first.container.textContent).toBe("4 – 3");
  });

  it("TeamBadge mostra le iniziali dell'avversario", () => {
    render(<TeamBadge name="Atl. Contarina" isFalco={false} size="md" />);
    expect(screen.getByText("AC")).toBeInTheDocument();
  });
});
