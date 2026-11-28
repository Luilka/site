import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import ProductDetail from "@/routes/[lang]/products/[slug].tsx";
import ServiceDetail from "@/routes/[lang]/services/[slug].tsx";
import WorkDetail from "@/routes/[lang]/work/[slug].tsx";
import { wrapIndex } from "@/shared/utils/wrap-index.util.ts";
import { viewerSlides } from "@/shared/utils/viewer-slides.util.ts";

function at(pathname: string): void {
  (globalThis as Record<string, unknown>).__NEXY_LOCATION__ = { pathname, search: "", hash: "", params: {} };
}

const stage = (container: HTMLElement) => container.querySelector("[data-part='viewer-stage'] img")?.getAttribute("src");

afterEach(() => at("/fr"));

describe("wrap index", () => {
  it("goes round the list in both directions", () => {
    expect(wrapIndex(5, 5)).toBe(0);
    expect(wrapIndex(-1, 5)).toBe(4);
    expect(wrapIndex(2, 5)).toBe(2);
  });

  it("stays at zero when the list is empty", () => {
    expect(wrapIndex(1, 0)).toBe(0);
  });
});

describe("viewer slides", () => {
  it("puts the cover first, then the gallery, and drops the cover when there is none", () => {
    const pic = (src: string) => ({ src, width: 1, height: 1 });
    expect(Array.from(viewerSlides(pic("c"), [pic("a")]), (item) => item.src)).toEqual(["c", "a"]);
    expect(Array.from(viewerSlides(undefined, [pic("a")]), (item) => item.src)).toEqual(["a"]);
  });
});

describe("product viewer", () => {
  it("shows the cover large with one thumbnail per picture", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    expect(stage(container)).toContain("/images/products/tala");
    expect(container.querySelectorAll("[data-part='viewer-thumbs'] button")).toHaveLength(5);
    expect(container.querySelector("[data-part='viewer-stage'] img")?.getAttribute("loading")).toBe("eager");
  });

  it("marks the shown thumbnail and swaps the large picture on click", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    fireEvent.click(screen.getByRole("button", { name: "Voir l'image 3" }));
    expect(stage(container)).toContain("/images/gallery/tala-2");
    expect(screen.getByRole("button", { name: "Voir l'image 3" }).getAttribute("aria-current")).toBe("true");
    expect(screen.getByRole("button", { name: "Voir l'image 1" }).getAttribute("aria-current")).toBeNull();
  });

  it("steps with the arrows and goes round at both ends", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    fireEvent.click(screen.getByRole("button", { name: "Image précédente" }));
    expect(stage(container)).toContain("/images/gallery/tala-4");
    fireEvent.click(screen.getByRole("button", { name: "Image suivante" }));
    expect(stage(container)).toContain("/images/products/tala");
  });

  it("shows the caption of the shown picture on a glass panel", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    expect(container.querySelector("figcaption")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Image suivante" }));
    const caption = container.querySelector("figcaption");
    expect(caption?.textContent).toContain("affiche à la une");
    expect(caption?.className).toContain("backdrop-blur");
  });

  it("speaks English on an English page", () => {
    at("/en/products/tala");
    render(<ProductDetail lang="en" slug="tala" />);
    expect(screen.getByRole("button", { name: "Next image" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Show image 2" })).toBeTruthy();
  });

  it("works for a project too", () => {
    const { container } = render(<WorkDetail lang="fr" slug="yano" />);
    expect(container.querySelectorAll("[data-part='viewer-thumbs'] button")).toHaveLength(5);
  });

  it("shows no viewer on a page that has no picture", () => {
    const { container } = render(<ServiceDetail lang="fr" slug="ux-design" />);
    expect(container.querySelector("[data-part='viewer-stage']")).toBeNull();
    expect(screen.queryByRole("button", { name: /image/i })).toBeNull();
  });
});

describe("product information", () => {
  it("puts the title, the description and the facts beside the pictures", () => {
    const { container } = render(<ProductDetail lang="fr" slug="pro" />);
    const info = container.querySelector("[data-part='detail-info']") as HTMLElement;
    expect(within(info).getByRole("heading", { level: 1, name: "Pro" })).toBeTruthy();
    const facts = Array.from(info.querySelectorAll("[data-part='fact']"), (item) => item.textContent).join(" ");
    expect(facts).toContain("Réseau social professionnel");
    expect(facts).toContain("Application mobile");
  });

  it("offers one main action and one way back, full width like the reference", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const actions = container.querySelector("[data-part='detail-actions']") as HTMLElement;
    const contact = within(actions).getByRole("link", { name: /Nous contacter/ });
    expect(contact.getAttribute("href")).toBe("/fr/contact");
    expect(contact.className).toContain("w-full");
    expect(within(actions).getByRole("link", { name: /produits/i }).getAttribute("href")).toBe("/fr/products");
  });

  it("describes the product under the actions, one titled block per section", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const about = container.querySelector("[data-part='detail-about']") as HTMLElement;
    const titles = Array.from(about.querySelectorAll("h2"), (item) => item.textContent);
    expect(titles).toEqual(["Le produit", "Ce que montre l'interface", "Nos choix de conception"]);
    expect(within(about).getAllByRole("listitem").length).toBeGreaterThanOrEqual(3);
  });

  it("shows only the title and the description on a page without facts or sections", () => {
    const { container } = render(<ServiceDetail lang="fr" slug="ux-design" />);
    expect(container.querySelectorAll("[data-part='fact']")).toHaveLength(0);
    expect(container.querySelector("[data-part='detail-about']")).toBeNull();
    expect(container.querySelector("h1")).not.toBeNull();
  });

  it("keeps a process band and the dark next card after the product", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    expect(container.querySelectorAll("[aria-hidden='true'] .lucide-motorbike").length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: /Produit suivant/ }).className).toContain("bg-night");
  });
});
