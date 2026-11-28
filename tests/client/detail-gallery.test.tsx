import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProductDetail from "@/routes/[lang]/products/[slug].tsx";
import ServiceDetail from "@/routes/[lang]/services/[slug].tsx";
import WorkDetail from "@/routes/[lang]/work/[slug].tsx";

describe("project page", () => {
  it("shows the cover, four more pictures of the project and the cover of the next one", () => {
    const { container } = render(<WorkDetail lang="fr" slug="yano" />);
    expect(container.querySelectorAll("img")).toHaveLength(6);
    expect(container.querySelector("img")?.getAttribute("loading")).toBe("eager");
    expect(container.querySelectorAll("figure img[loading='lazy']")).toHaveLength(4);
  });

  it("pairs the left over pictures of a project in one row after its two sections", () => {
    const { container } = render(<WorkDetail lang="fr" slug="yano" />);
    expect(container.querySelectorAll("[data-part='feature']")).toHaveLength(2);
    const rows = container.querySelectorAll("[data-part='gallery-row']");
    expect(Array.from(rows, (row) => row.children.length)).toEqual([2]);
    expect(rows[0]?.className).toContain("grid-cols-2");
  });

  it("gives every product a gallery of its own pictures", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const sources = Array.from(container.querySelectorAll("figure img"), (item) => item.getAttribute("src"));
    expect(sources).toHaveLength(4);
    expect(sources.every((source) => source?.includes("/images/gallery/tala-"))).toBe(true);
  });

  it("offers the next project and wraps to the first one after the last", () => {
    render(<WorkDetail lang="fr" slug="privatis-capital-invest" />);
    const link = screen.getByRole("link", { name: /Projet suivant/ });
    expect(link.getAttribute("href")).toBe("/fr/work/yano");
    expect(link.textContent).toContain("Yano");
  });

  it("names the next item in the language and the kind of the page", () => {
    (globalThis as Record<string, unknown>).__NEXY_LOCATION__ = { pathname: "/en/products/tala", search: "", hash: "", params: {} };
    const product = render(<ProductDetail lang="en" slug="tala" />);
    expect(screen.getByRole("link", { name: /Next product/ }).getAttribute("href")).toBe("/en/products/vuga");
    product.unmount();
    (globalThis as Record<string, unknown>).__NEXY_LOCATION__ = { pathname: "/fr/services/ux-design", search: "", hash: "", params: {} };
    render(<ServiceDetail lang="fr" slug="ux-design" />);
    expect(screen.getByRole("link", { name: /Service suivant/ })).toBeTruthy();
  });

  it("shows no gallery on a page that has no pictures", () => {
    const { container } = render(<ServiceDetail lang="fr" slug="ux-design" />);
    expect(container.querySelectorAll("[data-part='gallery-row']")).toHaveLength(0);
  });
});
