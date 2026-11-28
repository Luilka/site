import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import ProductDetail from "@/routes/[lang]/products/[slug].tsx";
import ServiceDetail from "@/routes/[lang]/services/[slug].tsx";
import WorkDetail from "@/routes/[lang]/work/[slug].tsx";
import { nextTabIndex } from "@/shared/utils/next-tab-index.util.ts";
import { wrapIndex } from "@/shared/utils/wrap-index.util.ts";

function at(pathname: string): void {
  (globalThis as Record<string, unknown>).__NEXY_LOCATION__ = { pathname, search: "", hash: "", params: {} };
}

afterEach(() => at("/fr"));

describe("tab helpers", () => {
  it("goes round a list in both directions", () => {
    expect(wrapIndex(2, 2)).toBe(0);
    expect(wrapIndex(-1, 2)).toBe(1);
    expect(wrapIndex(1, 0)).toBe(0);
  });

  it("moves with the arrows, Home and End, and ignores other keys", () => {
    expect(nextTabIndex("ArrowRight", 0, 2)).toBe(1);
    expect(nextTabIndex("ArrowRight", 1, 2)).toBe(0);
    expect(nextTabIndex("ArrowLeft", 0, 2)).toBe(1);
    expect(nextTabIndex("Home", 1, 3)).toBe(0);
    expect(nextTabIndex("End", 0, 3)).toBe(2);
    expect(nextTabIndex("Enter", 0, 3)).toBeNull();
  });
});

describe("tabs after the hero", () => {
  it("puts a tab list right after the hero, before the fact cards", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const list = screen.getByRole("tablist", { name: "Sections de la page" });
    const hero = container.querySelector("[data-part='detail-hero']") as HTMLElement;
    const card = container.querySelector("[data-part='fact-card']") as HTMLElement;
    expect(hero.compareDocumentPosition(list) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(list.compareDocumentPosition(card) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("offers an overview and a gallery, the overview being shown first", () => {
    render(<ProductDetail lang="fr" slug="tala" />);
    const tabs = screen.getAllByRole("tab");
    expect(Array.from(tabs, (tab) => tab.querySelector("[data-part='tab-label']")?.textContent)).toEqual(["Aperçu", "Galerie"]);
    expect(tabs[0]?.getAttribute("aria-selected")).toBe("true");
    expect(tabs[1]?.getAttribute("aria-selected")).toBe("false");
  });

  it("shows the facts and the text under the overview and hides the pictures", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const [overview, gallery] = screen.getAllByRole("tabpanel", { hidden: true });
    expect(overview?.hasAttribute("hidden")).toBe(false);
    expect(overview?.querySelector("[data-part='fact-card']")).not.toBeNull();
    expect(overview?.querySelector("[data-part='detail-block']")).not.toBeNull();
    expect(gallery?.hasAttribute("hidden")).toBe(true);
    expect(gallery?.querySelector("[data-part='bento']")).not.toBeNull();
    expect(container.querySelectorAll("[data-part='bento']")).toHaveLength(1);
  });

  it("swaps the panels when a tab is chosen", () => {
    render(<ProductDetail lang="fr" slug="tala" />);
    fireEvent.click(screen.getByRole("tab", { name: /^Galerie/ }));
    const [overview, gallery] = screen.getAllByRole("tabpanel", { hidden: true });
    expect(screen.getByRole("tab", { name: /^Galerie/ }).getAttribute("aria-selected")).toBe("true");
    expect(gallery?.hasAttribute("hidden")).toBe(false);
    expect(overview?.hasAttribute("hidden")).toBe(true);
  });

  it("links each tab to its panel, and gives the chosen tab the only tab stop", () => {
    render(<ProductDetail lang="fr" slug="tala" />);
    const tabs = screen.getAllByRole("tab");
    const panels = screen.getAllByRole("tabpanel", { hidden: true });
    expect(tabs[0]?.getAttribute("aria-controls")).toBe(panels[0]?.id);
    expect(panels[0]?.getAttribute("aria-labelledby")).toBe(tabs[0]?.id);
    expect(tabs[0]?.getAttribute("tabindex")).toBe("0");
    expect(tabs[1]?.getAttribute("tabindex")).toBe("-1");
  });

  it("moves with the keyboard and takes the focus along", () => {
    render(<ProductDetail lang="fr" slug="tala" />);
    const tabs = screen.getAllByRole("tab");
    tabs[0]?.focus();
    fireEvent.keyDown(tabs[0] as HTMLElement, { key: "ArrowRight" });
    expect(tabs[1]?.getAttribute("aria-selected")).toBe("true");
    expect(document.activeElement).toBe(tabs[1]);
    fireEvent.keyDown(tabs[1] as HTMLElement, { key: "ArrowRight" });
    expect(tabs[0]?.getAttribute("aria-selected")).toBe("true");
    fireEvent.keyDown(tabs[0] as HTMLElement, { key: "End" });
    expect(tabs[1]?.getAttribute("aria-selected")).toBe("true");
  });

  it("draws real tabs: a thin line under the whole bar and a thicker line under the chosen tab", () => {
    render(<ProductDetail lang="fr" slug="tala" />);
    const [first, second] = screen.getAllByRole("tab");
    expect(screen.getByRole("tablist").className).toContain("border-b");
    expect(first?.className).toContain("border-b-2");
    expect(first?.className).toContain("border-night");
    expect(second?.className).toContain("border-transparent");
    expect(first?.className).not.toContain("bg-night");
    expect(first?.className).not.toContain("pill-shape");
  });

  it("keeps a target of at least 24 pixels", () => {
    render(<ProductDetail lang="fr" slug="tala" />);
    expect(screen.getAllByRole("tab")[0]?.className).toContain("py-3");
  });

  it("puts a count badge beside each label: the text sections and the pictures", () => {
    render(<ProductDetail lang="fr" slug="tala" />);
    expect(Array.from(screen.getAllByRole("tab"), (tab) => tab.querySelector("[data-part='tab-badge']")?.textContent)).toEqual(["3", "5"]);
  });

  it("darkens the badge of the chosen tab only", () => {
    render(<ProductDetail lang="fr" slug="tala" />);
    const [first, second] = Array.from(screen.getAllByRole("tab"), (tab) => tab.querySelector("[data-part='tab-badge']"));
    expect(first?.className).toContain("bg-night");
    expect(second?.className).not.toContain("bg-night");
    fireEvent.click(screen.getByRole("tab", { name: /^Galerie/ }));
    expect(screen.getAllByRole("tab")[1]?.querySelector("[data-part='tab-badge']")?.className).toContain("bg-night");
  });

  it("counts a project the same way", () => {
    render(<WorkDetail lang="fr" slug="yano" />);
    expect(Array.from(screen.getAllByRole("tab"), (tab) => tab.querySelector("[data-part='tab-badge']")?.textContent)).toEqual(["2", "5"]);
  });

  it("works for a project and in English", () => {
    at("/en/work/yano");
    render(<WorkDetail lang="en" slug="yano" />);
    expect(screen.getByRole("tablist", { name: "Page sections" })).toBeTruthy();
    expect(Array.from(screen.getAllByRole("tab"), (tab) => tab.querySelector("[data-part='tab-label']")?.textContent)).toEqual(["Overview", "Gallery"]);
  });

  it("shows no tabs on a page without pictures, and keeps its content", () => {
    const { container } = render(<ServiceDetail lang="fr" slug="ux-design" />);
    expect(screen.queryByRole("tablist")).toBeNull();
    expect(within(container).queryAllByRole("tabpanel", { hidden: true })).toHaveLength(0);
    expect(container.querySelector("h1")).not.toBeNull();
  });
});
