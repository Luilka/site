import { render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import ProductDetail from "@/routes/[lang]/products/[slug].tsx";
import ServiceDetail from "@/routes/[lang]/services/[slug].tsx";
import WorkDetail from "@/routes/[lang]/work/[slug].tsx";

function at(pathname: string): void {
  (globalThis as Record<string, unknown>).__NEXY_LOCATION__ = { pathname, search: "", hash: "", params: {} };
}

const part = (container: HTMLElement, name: string) => container.querySelector(`[data-part='${name}']`) as HTMLElement;

afterEach(() => at("/fr"));

describe("showcase hero", () => {
  it("opens on a dark panel with the title, the description and the big cover", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const hero = part(container, "detail-hero");
    expect(hero.className).toContain("bg-night");
    expect(within(hero).getByRole("heading", { level: 1, name: "Tala" })).toBeTruthy();
    const cover = hero.querySelector("img");
    expect(cover?.getAttribute("src")).toContain("/images/products/tala");
    expect(cover?.getAttribute("loading")).toBe("eager");
    expect(cover?.getAttribute("fetchpriority")).toBe("high");
  });

  it("offers the contact action first and the way back to the list", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const actions = part(container, "detail-actions");
    expect(within(actions).getByRole("link", { name: /Nous contacter/ }).getAttribute("href")).toBe("/fr/contact");
    const back = within(actions).getByRole("link", { name: /produits/i });
    expect(back.getAttribute("href")).toBe("/fr/products");
    expect(back.className).toContain("text-paper");
    expect(back.className).toContain("bg-transparent");
  });

  it("has no picture on a page that has none, but keeps the title", () => {
    const { container } = render(<ServiceDetail lang="fr" slug="ux-design" />);
    const hero = part(container, "detail-hero");
    expect(hero.querySelector("img")).toBeNull();
    expect(hero.querySelector("h1")).not.toBeNull();
  });
});

describe("fact cards", () => {
  it("shows each fact on a card in the colours of the home page steps", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const cards = Array.from(container.querySelectorAll("[data-part='fact-card']"));
    expect(cards).toHaveLength(3);
    expect(cards[0]?.className).toContain("bg-night");
    expect(cards[1]?.className).toContain("bg-gold");
    expect(cards[2]?.className).toContain("bg-gray");
    expect(cards[0]?.textContent).toContain("Type");
    expect(cards[0]?.textContent).toContain("Plateforme de streaming vidéo");
  });

  it("puts the value on the grid panel, as the home steps do with their number", () => {
    const { container } = render(<ProductDetail lang="fr" slug="pro" />);
    expect(part(container, "fact-card").querySelector("[data-part='fact-value']")?.className).toContain("bg-grid");
  });

  it("shows no card on a page without facts", () => {
    const { container } = render(<ServiceDetail lang="fr" slug="ux-design" />);
    expect(container.querySelectorAll("[data-part='fact-card']")).toHaveLength(0);
  });
});

describe("bento gallery", () => {
  it("lays the four pictures out as a grid with one large picture", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const cells = Array.from(part(container, "bento").children);
    expect(cells).toHaveLength(4);
    expect(cells[0]?.className).toContain("col-span-2");
    expect(cells[3]?.className).toContain("col-span-3");
    expect(cells[0]?.querySelector("img")?.getAttribute("src")).toContain("/images/gallery/tala-1");
  });

  it("lays each caption on glass over its picture and loads the pictures late", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const caption = part(container, "bento").querySelector("figcaption");
    expect(caption?.textContent).toContain("affiche à la une");
    expect(caption?.className).toContain("backdrop-blur");
    expect(part(container, "bento").querySelector("img")?.getAttribute("loading")).toBe("lazy");
  });

  it("works for a project too, without a caption when none is written", () => {
    const { container } = render(<WorkDetail lang="fr" slug="yano" />);
    expect(part(container, "bento").children).toHaveLength(4);
    expect(part(container, "bento").querySelector("figcaption")).toBeNull();
  });

  it("is absent on a page without pictures", () => {
    const { container } = render(<ServiceDetail lang="fr" slug="ux-design" />);
    expect(container.querySelector("[data-part='bento']")).toBeNull();
  });
});

describe("text blocks", () => {
  it("writes one wide block per section, with a large title and the text beside it", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const blocks = Array.from(container.querySelectorAll("[data-part='detail-block']"));
    expect(Array.from(blocks, (block) => block.querySelector("h2")?.textContent)).toEqual(["Le produit", "Ce que montre l'interface", "Nos choix de conception"]);
    expect(blocks[0]?.querySelector("h2")?.className).toContain("text-(length:--text-2xl)");
    expect(within(blocks[1] as HTMLElement).getAllByRole("listitem").length).toBeGreaterThanOrEqual(3);
  });

  it("reads in English on an English page", () => {
    at("/en/products/tala");
    render(<ProductDetail lang="en" slug="tala" />);
    expect(screen.getByRole("heading", { level: 2, name: "The product" })).toBeTruthy();
    expect(screen.getByRole("link", { name: /Next product/ }).getAttribute("href")).toBe("/en/products/vuga");
  });

  it("shows no block on a page without sections", () => {
    const { container } = render(<ServiceDetail lang="fr" slug="ux-design" />);
    expect(container.querySelectorAll("[data-part='detail-block']")).toHaveLength(0);
  });
});

describe("end of the page", () => {
  it("keeps a process band and the dark next card", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    expect(container.querySelectorAll("[aria-hidden='true'] .lucide-motorbike").length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: /Produit suivant/ }).className).toContain("bg-night");
  });
});
