import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Index from "@/pages/Index";

describe("Index", () => {
  it("la homepage segue l'ordine del mockup", () => {
    const { container } = render(
      <MemoryRouter>
        <Index />
      </MemoryRouter>,
    );
    const ids = ["top", "partite", "squadra", "sponsor", "dove"];
    const nodes = ids.map((id) => document.getElementById(id));
    nodes.forEach((n, i) => expect(n, `#${ids[i]}`).not.toBeNull());
    for (let i = 1; i < nodes.length; i++) {
      expect(nodes[i - 1]!.compareDocumentPosition(nodes[i]!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 2, name: "Ultimi risultati" })).toBeInTheDocument();
    expect(container.querySelectorAll("iframe")).toHaveLength(0);
    expect(container.querySelector("video")).toBeNull();
  });
});
