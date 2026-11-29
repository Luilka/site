import { render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import ProductDetail from "@/routes/[lang]/products/[slug].tsx";
import ServiceDetail from "@/routes/[lang]/services/[slug].tsx";
import WorkDetail from "@/routes/[lang]/work/[slug].tsx";

function at(pathname: string): void {
  (globalThis as Record<string, unknown>).__NEXY_LOCATION__ = { pathname, search: "", hash: "", params: {} };
}

afterEach(() => at("/fr"));

const preview = (container: HTMLElement) => container.querySelector("[data-part='next-preview']") as HTMLElement;

describe("next item", () => {
  it("shows a preview of the banner of the next page instead of a picture", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const link = screen.getByRole("link", { name: /Produit suivant/ });
    expect(link.querySelector("img")).toBeNull();
    expect(link.contains(preview(container))).toBe(true);
  });

  it("shows the logo and the description of the next page, and no button", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    expect(preview(container).querySelector("[data-part='detail-icon']")).not.toBeNull();
    expect(preview(container).textContent).toContain("Une application de location de maison");
    expect(preview(container).querySelector("button, a, h1, h2")).toBeNull();
  });

  it("does not repeat the name, which the card already gives", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    expect(screen.getAllByText("Vuga")).toHaveLength(1);
    expect(preview(container).textContent).not.toBe("Vuga");
  });

  it("wears the colours of the next page, with its shapes", () => {
    const { container } = render(<WorkDetail lang="fr" slug="privatis-capital-invest" />);
    expect(preview(container).style.background).toMatch(/^rgb\(\d+, \d+, \d+\)$/);
    expect(preview(container).querySelector("[data-part='detail-shapes']")).not.toBeNull();
    expect(preview(container).querySelector("[style*='color']")).not.toBeNull();
  });

  it("keeps a plain preview, with the description alone, for a page with no brand", () => {
    const { container } = render(<ServiceDetail lang="fr" slug="ux-design" />);
    expect(preview(container).querySelector("[data-part='detail-icon']")).toBeNull();
    expect(preview(container).className).toContain("bg-gray");
    expect(within(preview(container)).getByText(/\S/)).toBeTruthy();
  });

  it("keeps the whole card one link", () => {
    render(<ProductDetail lang="fr" slug="pro" />);
    const link = screen.getByRole("link", { name: /Produit suivant/ });
    expect(link.getAttribute("href")).toBe("/fr/products/tala");
  });
});
