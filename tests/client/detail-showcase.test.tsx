import { render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import ProductDetail from "@/routes/[lang]/products/[slug].tsx";
import ServiceDetail from "@/routes/[lang]/services/[slug].tsx";
import WorkDetail from "@/routes/[lang]/work/[slug].tsx";

function at(pathname: string): void {
  (globalThis as Record<string, unknown>).__NEXY_LOCATION__ = { pathname, search: "", hash: "", params: {} };
}

const hero = (container: HTMLElement) => container.querySelector("[data-part='detail-hero']") as HTMLElement;

const part = (container: HTMLElement, name: string) => container.querySelector(`[data-part='${name}']`) as HTMLElement;

afterEach(() => at("/fr"));

describe("showcase hero", () => {
  it("is a low banner whose background is a picture, with no night colour and no dot pattern", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    expect(hero(container).className).not.toContain("bg-night");
    expect(hero(container).className).not.toContain("bg-dots");
    expect(hero(container).className).toContain("overflow-hidden");
    const background = hero(container).querySelector(":scope > img");
    expect(background?.getAttribute("src")).toContain("/images/products/tala");
    expect(background?.className).toContain("absolute");
  });

  it("lays a blurred glass over the picture, as tall as a banner", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const glass = part(container, "detail-glass");
    expect(glass.className).toContain("backdrop-blur");
    expect(glass.className).toContain("min-h-[220px]");
    expect(glass.parentElement).toBe(hero(container));
  });

  it("puts the icon on the left, then the title and the description, without the section tag", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const glass = part(container, "detail-glass");
    expect(glass.firstElementChild?.getAttribute("data-part")).toBe("detail-icon");
    expect(glass.firstElementChild?.textContent).toBe("T");
    expect(within(glass).getByRole("heading", { level: 1, name: "Tala" })).toBeTruthy();
    expect(within(glass).getByText(/plateforme de streaming vidéo/)).toBeTruthy();
    expect(within(glass).queryByText("Produits")).toBeNull();
  });

  it("offers the contact action first and the way back to the list, on the right", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const actions = part(container, "detail-actions");
    expect(part(container, "detail-glass").lastElementChild).toBe(actions);
    expect(within(actions).getByRole("link", { name: /Nous contacter/ }).getAttribute("href")).toBe("/fr/contact");
    expect(within(actions).getByRole("link", { name: /produits/i }).getAttribute("href")).toBe("/fr/products");
  });

  it("has no icon and no background picture on a page that has no picture, but keeps the title", () => {
    const { container } = render(<ServiceDetail lang="fr" slug="ux-design" />);
    expect(hero(container).querySelector("[data-part='detail-icon']")).toBeNull();
    expect(hero(container).querySelector("img")).toBeNull();
    expect(hero(container).querySelector("h1")).not.toBeNull();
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
  it("opens with the big cover, then the pictures of the gallery", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const cells = Array.from(part(container, "bento").children);
    expect(cells).toHaveLength(5);
    expect(cells[0]?.className).toContain("col-span-2");
    expect(cells[0]?.querySelector("img")?.getAttribute("src")).toContain("/images/products/tala");
    expect(cells[1]?.querySelector("img")?.getAttribute("src")).toContain("/images/gallery/tala-1");
    expect(cells[4]?.className).toContain("col-span-2");
  });

  it("loads the cover at once, with the cover transition name, and the rest late", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const images = part(container, "bento").querySelectorAll("img");
    expect(images[0]?.getAttribute("loading")).toBe("eager");
    expect(images[0]?.getAttribute("fetchpriority")).toBe("high");
    expect((images[0] as HTMLElement).style.viewTransitionName).toContain("cover");
    expect(images[1]?.getAttribute("loading")).toBe("lazy");
  });

  it("lays each caption on glass over its picture", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const caption = part(container, "bento").querySelector("figcaption");
    expect(caption?.textContent).toContain("affiche à la une");
    expect(caption?.className).toContain("backdrop-blur");
  });

  it("works for a project too, without a caption when none is written", () => {
    const { container } = render(<WorkDetail lang="fr" slug="yano" />);
    expect(part(container, "bento").children).toHaveLength(5);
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
