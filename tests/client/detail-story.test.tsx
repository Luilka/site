import { render, screen, within } from "@testing-library/react";
import { splitFeatures } from "@/shared/utils/split-features.util.ts";
import { afterEach, describe, expect, it } from "vitest";
import ProductDetail from "@/routes/[lang]/products/[slug].tsx";
import ServiceDetail from "@/routes/[lang]/services/[slug].tsx";
import WorkDetail from "@/routes/[lang]/work/[slug].tsx";

function at(pathname: string): void {
  (globalThis as Record<string, unknown>).__NEXY_LOCATION__ = { pathname, search: "", hash: "", params: {} };
}

afterEach(() => at("/fr"));

const pic = (src: string) => ({ src, width: 1, height: 1 });

describe("split features", () => {
  it("pairs each section with the picture of the same position and keeps the pictures left over", () => {
    const sections = [{ title: "A", paragraphs: [] }, { title: "B", paragraphs: [] }];
    const split = splitFeatures(sections, [pic("1"), pic("2"), pic("3")]);
    expect(Array.from(split.features, (item) => [item.section.title, item.image?.src])).toEqual([["A", "1"], ["B", "2"]]);
    expect(Array.from(split.rest, (item) => item.src)).toEqual(["3"]);
  });

  it("keeps a section that has no picture", () => {
    const split = splitFeatures([{ title: "A", paragraphs: [] }, { title: "B", paragraphs: [] }], [pic("1")]);
    expect(split.features[1]?.image).toBeUndefined();
    expect(split.rest).toEqual([]);
  });
});

describe("product page content", () => {
  it("explains the product, what the interface shows and the design choices", () => {
    render(<ProductDetail lang="fr" slug="tala" />);
    for (const title of ["Le produit", "Ce que montre l'interface", "Nos choix de conception"]) {
      expect(screen.getByRole("heading", { level: 2, name: title })).toBeTruthy();
    }
    expect(screen.getByText(/Tala est une plateforme de streaming vidéo/)).toBeTruthy();
  });

  it("lists what the interface shows as bullet points", () => {
    render(<ProductDetail lang="fr" slug="vuga" />);
    const section = screen.getByRole("heading", { level: 2, name: "Ce que montre l'interface" }).parentElement as HTMLElement;
    expect(within(section).getAllByRole("listitem").length).toBeGreaterThanOrEqual(3);
  });

  it("summarises the product in fact pills laid on the cover, like the cards of the home page", () => {
    const { container } = render(<ProductDetail lang="fr" slug="pro" />);
    const facts = Array.from(container.querySelectorAll("[data-part='fact']"), (item) => item.textContent);
    expect(facts.join(" ")).toContain("Réseau social professionnel");
    expect(facts.join(" ")).toContain("Application mobile");
    expect(container.querySelector("[data-part='fact']")?.closest("[class*='backdrop-blur']")).not.toBeNull();
  });

  it("captions every picture of the gallery with what it shows", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const captions = Array.from(container.querySelectorAll("figcaption"), (item) => item.textContent);
    expect(captions).toHaveLength(4);
    expect(captions[0]).toContain("affiche à la une");
  });

  it("reads the text in the language of the page", () => {
    at("/en/products/tala");
    render(<ProductDetail lang="en" slug="tala" />);
    expect(screen.getByRole("heading", { level: 2, name: "The product" })).toBeTruthy();
    expect(screen.getByText(/Tala is a video streaming platform/)).toBeTruthy();
  });

  it("lays each section beside its picture, alternating the side like a product page", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const rows = Array.from(container.querySelectorAll("[data-part='feature']"));
    expect(rows).toHaveLength(3);
    expect(rows[0]?.className).not.toContain("flex-row-reverse");
    expect(rows[1]?.className).toContain("flex-row-reverse");
    expect(rows[0]?.querySelector("h2")?.textContent).toBe("Le produit");
    expect(rows[0]?.querySelector("img")?.getAttribute("src")).toContain("/images/gallery/tala-1");
    expect(Array.from(rows, (row) => row.querySelector("[data-part='feature-number']")?.textContent)).toEqual(["01", "02", "03"]);
  });

  it("shows the pictures left over after the sections as a showcase", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const showcase = container.querySelectorAll("[data-part='gallery-row']");
    expect(showcase).toHaveLength(1);
    expect(showcase[0]?.querySelector("img")?.getAttribute("src")).toContain("/images/gallery/tala-4");
  });

  it("opens the page with a contact action and a way back to the list", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const actions = container.querySelector("[data-part='detail-actions']") as HTMLElement;
    expect(within(actions).getByRole("link", { name: /Nous contacter/ }).getAttribute("href")).toBe("/fr/contact");
    expect(within(actions).getByRole("link", { name: /produits/i }).getAttribute("href")).toBe("/fr/products");
  });

  it("keeps a process band before the end of the page", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    expect(container.querySelectorAll("[aria-hidden='true'] .lucide-motorbike").length).toBeGreaterThan(0);
  });

  it("puts the next item on a dark card like the contact card", () => {
    render(<ProductDetail lang="fr" slug="tala" />);
    expect(screen.getByRole("link", { name: /Produit suivant/ }).className).toContain("bg-night");
  });

  it("lays each caption on a glass panel over its picture", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const caption = container.querySelector("[data-part='feature'] figcaption");
    expect(caption?.className).toContain("backdrop-blur");
    expect(caption?.className).toContain("absolute");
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

describe("pages without a text of their own", () => {
  it("show no section and no facts", () => {
    at("/fr/services/ux-design");
    const { container } = render(<ServiceDetail lang="fr" slug="ux-design" />);
    expect(container.querySelectorAll("[data-part='fact']")).toHaveLength(0);
    expect(container.querySelectorAll("[data-part='feature']")).toHaveLength(0);
  });
});
