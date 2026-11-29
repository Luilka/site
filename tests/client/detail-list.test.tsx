import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import ProductDetail from "@/routes/[lang]/products/[slug].tsx";
import ServiceDetail from "@/routes/[lang]/services/[slug].tsx";
import WorkDetail from "@/routes/[lang]/work/[slug].tsx";

function at(pathname: string): void {
  (globalThis as Record<string, unknown>).__NEXY_LOCATION__ = { pathname, search: "", hash: "", params: {} };
}

afterEach(() => at("/fr"));

const labelsOf = (container: HTMLElement) => Array.from(container.querySelectorAll("[data-part='stage-label']"), (node) => node.textContent);
const after = (first: Element | null, second: Element | null) => Boolean((first as Node).compareDocumentPosition(second as Node) & Node.DOCUMENT_POSITION_FOLLOWING);

describe("detail page as a list", () => {
  it("has no tabs at all", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    expect(screen.queryByRole("tablist")).toBeNull();
    expect(screen.queryAllByRole("tab")).toHaveLength(0);
    expect(container.querySelectorAll("[role='tabpanel']")).toHaveLength(0);
  });

  it("starts with the context, then the process, and ends with the result in pictures", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    expect(labelsOf(container)).toEqual(["Contexte", "Mission", "Conception", "Livrables", "Galerie"]);
  });

  it("only lists the stages a project has something to say about", () => {
    const yano = render(<WorkDetail lang="fr" slug="yano" />);
    expect(labelsOf(yano.container)).toEqual(["Mission", "Conception", "Livrables", "Galerie"]);
    yano.unmount();
    const privatis = render(<WorkDetail lang="fr" slug="privatis-capital-invest" />);
    expect(labelsOf(privatis.container)).toEqual(["Mission", "Livrables", "Galerie"]);
  });

  it("shows everything at once, nothing hidden", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    expect(container.querySelectorAll("[hidden]")).toHaveLength(0);
    expect(container.querySelectorAll("[data-part='detail-block']")).toHaveLength(4);
  });

  it("puts the context before the facts and the facts before the pictures", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const label = container.querySelector("[data-part='stage-label']");
    const card = container.querySelector("[data-part='fact-card']");
    const bento = container.querySelector("[data-part='bento']");
    expect(after(container.querySelector("[data-part='detail-hero']"), label)).toBe(true);
    expect(after(label, card)).toBe(true);
    expect(after(card, bento)).toBe(true);
    expect(container.querySelectorAll("[data-part='bento']")).toHaveLength(1);
  });

  it("writes each stage under its own label with its own title", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const titles = Array.from(container.querySelectorAll("[data-part='detail-block'] h2"), (node) => node.textContent);
    expect(titles).toEqual(["Le problème", "La mission", "Nos choix de conception", "Les écrans"]);
  });

  it("stacks the title above its text, in one column", () => {
    const { container } = render(<ProductDetail lang="fr" slug="vuga" />);
    const block = container.querySelector("[data-part='detail-block']") as HTMLElement;
    expect(block.className).toContain("flex-col");
    expect(block.className).not.toContain("grid-cols");
    expect(block.firstElementChild?.tagName).toBe("H2");
  });

  it("opens with the problem that was posed, not with a challenge", () => {
    const { container } = render(<ProductDetail lang="fr" slug="vuga" />);
    const first = container.querySelector("[data-part='detail-block']") as HTMLElement;
    expect(first.querySelector("h2")?.textContent).toBe("Le problème");
    expect(first.textContent).toContain("Brazzaville");
    expect(first.querySelectorAll("p").length).toBeGreaterThanOrEqual(2);
    expect(first.textContent).not.toContain("Vuga répond");
    expect((first.lastElementChild as HTMLElement).className).not.toContain("max-w");
  });

  it("names each stage as a region of the page", () => {
    render(<ProductDetail lang="fr" slug="tala" />);
    expect(screen.getByRole("region", { name: "Contexte" })).toBeTruthy();
    expect(screen.getByRole("region", { name: "Galerie" })).toBeTruthy();
  });

  it("works in English", () => {
    at("/en/products/pro");
    const { container } = render(<ProductDetail lang="en" slug="pro" />);
    expect(labelsOf(container)).toEqual(["Context", "Mission", "Design", "Deliverables", "Gallery"]);
  });

  it("shows no stage on a page without pictures or text", () => {
    const { container } = render(<ServiceDetail lang="fr" slug="ux-design" />);
    expect(labelsOf(container)).toEqual([]);
    expect(container.querySelector("h1")).not.toBeNull();
  });
});
