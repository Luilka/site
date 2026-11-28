import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import ProductDetail from "@/routes/[lang]/products/[slug].tsx";
import ServiceDetail from "@/routes/[lang]/services/[slug].tsx";
import WorkDetail from "@/routes/[lang]/work/[slug].tsx";

function at(pathname: string): void {
  (globalThis as Record<string, unknown>).__NEXY_LOCATION__ = { pathname, search: "", hash: "", params: {} };
}

afterEach(() => at("/fr"));

describe("product page content", () => {
  it("explains the product in the language of the page", () => {
    render(<ProductDetail lang="fr" slug="tala" />);
    expect(screen.getByText(/Tala est une plateforme de streaming vidéo/)).toBeTruthy();
    at("/en/products/tala");
    render(<ProductDetail lang="en" slug="tala" />);
    expect(screen.getByText(/Tala is a video streaming platform/)).toBeTruthy();
  });

  it("offers the next item and wraps to the first one after the last", () => {
    render(<WorkDetail lang="fr" slug="privatis-capital-invest" />);
    const link = screen.getByRole("link", { name: /Projet suivant/ });
    expect(link.getAttribute("href")).toBe("/fr/work/yano");
    expect(link.textContent).toContain("Yano");
  });

  it("names the next item by kind and language", () => {
    at("/en/products/tala");
    const product = render(<ProductDetail lang="en" slug="tala" />);
    expect(screen.getByRole("link", { name: /Next product/ }).getAttribute("href")).toBe("/en/products/vuga");
    product.unmount();
    at("/fr/services/ux-design");
    render(<ServiceDetail lang="fr" slug="ux-design" />);
    expect(screen.getByRole("link", { name: /Service suivant/ })).toBeTruthy();
  });
});

describe("project page content", () => {
  it("states the mission and what the services cover, using only what the site already says", () => {
    render(<WorkDetail lang="fr" slug="vox-congo" />);
    expect(screen.getByRole("heading", { level: 2, name: "La mission" })).toBeTruthy();
    expect(screen.getByText(/Vox Congo est une application mobile/)).toBeTruthy();
    expect(screen.getAllByText(/Nous concevons des écrans clairs/).length).toBeGreaterThan(0);
  });

  it("lists the deliverables of a rebranding", () => {
    render(<WorkDetail lang="fr" slug="privatis-capital-invest" />);
    expect(screen.getByText(/La charte graphique/)).toBeTruthy();
    expect(screen.getByText(/Le système de design/)).toBeTruthy();
  });

  it("invents no client, year or result", () => {
    const { container } = render(<WorkDetail lang="fr" slug="mitemo" />);
    expect(container.textContent).not.toMatch(/\b(19|20)\d{2}\b|%|clients? satisfaits?|augmentation/i);
  });
});
