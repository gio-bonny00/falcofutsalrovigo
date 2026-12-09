import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { ConsentGate } from "@/components/ConsentGate";

describe("ConsentGate", () => {
  beforeEach(() => {
    delete window._iub;
  });

  it("blocks third-party content when no consent is given", () => {
    render(
      <ConsentGate serviceName="Instagram" description="Test description">
        <iframe title="Instagram embed" src="https://example.com" />
      </ConsentGate>
    );

    expect(screen.queryByTitle("Instagram embed")).not.toBeInTheDocument();
    expect(screen.getByText(/Contenuto esterno \(Instagram\) bloccato/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Gestisci preferenze cookie/i })).toBeInTheDocument();
  });

  it("keeps content blocked when only necessary purpose (1) is enabled", () => {
    render(
      <ConsentGate serviceName="OpenStreetMap" description="Test map">
        <iframe title="OSM embed" src="https://example.com" />
      </ConsentGate>
    );

    act(() => {
      window.dispatchEvent(
        new CustomEvent("iubenda-consent-updated", {
          detail: { purposes: { "1": true, "5": false } },
        })
      );
    });

    expect(screen.queryByTitle("OSM embed")).not.toBeInTheDocument();
  });

  it("renders content when consent is granted", () => {
    render(
      <ConsentGate serviceName="Instagram" description="Test description">
        <iframe title="Instagram embed" src="https://example.com" />
      </ConsentGate>
    );

    act(() => {
      window.dispatchEvent(
        new CustomEvent("iubenda-consent-updated", {
          detail: { consent: true },
        })
      );
    });

    expect(screen.getByTitle("Instagram embed")).toBeInTheDocument();
  });

  it("renders content when a non-necessary purpose is enabled", () => {
    render(
      <ConsentGate serviceName="OpenStreetMap" description="Test map">
        <iframe title="OSM embed" src="https://example.com" />
      </ConsentGate>
    );

    act(() => {
      window.dispatchEvent(
        new CustomEvent("iubenda-consent-updated", {
          detail: { purposes: { "1": true, "3": true } },
        })
      );
    });

    expect(screen.getByTitle("OSM embed")).toBeInTheDocument();
  });

  it("opens Iubenda preferences when button is clicked", () => {
    const openPreferences = vi.fn();
    window._iub = { cs: { api: { openPreferences } } };

    render(
      <ConsentGate serviceName="Instagram" description="Test description">
        <iframe title="Instagram embed" src="https://example.com" />
      </ConsentGate>
    );

    fireEvent.click(screen.getByRole("button", { name: /Gestisci preferenze cookie/i }));
    expect(openPreferences).toHaveBeenCalledTimes(1);
  });
});
