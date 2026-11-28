import { fireEvent, render, screen } from "@testing-library/react";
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

const labelsOf = () => Array.from(screen.getAllByRole("tab"), (tab) => tab.querySelector("[data-part='tab-label']")?.textContent);
const badgesOf = () => Array.from(screen.getAllByRole("tab"), (tab) => tab.querySelector("[data-part='tab-badge']")?.textContent);

describe("tabs after the hero", () => {
  it("puts a tab list right after the hero, before the fact cards", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const list = screen.getByRole("tablist", { name: "Sections de la page" });
    const hero = container.querySelector("[data-part='detail-hero']") as HTMLElement;
    const card = container.querySelector("[data-part='fact-card']") as HTMLElement;
    expect(hero.compareDocumentPosition(list) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(list.compareDocumentPosition(card) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("follows the process the studio promises: problem, mission, design, deliverables, then the gallery", () => {
    render(<ProductDetail lang="fr" slug="tala" />);
    expect(labelsOf()).toEqual(["Problème", "Mission", "Conception", "Livrables", "Galerie"]);
  });

  it("shows only the stages a project has something to say about", () => {
    render(<WorkDetail lang="fr" slug="yano" />);
    expect(labelsOf()).toEqual(["Mission", "Conception", "Livrables", "Galerie"]);
  });

  it("keeps a stage out when the text for it is not written yet, instead of showing an empty tab", () => {
    render(<WorkDetail lang="fr" slug="privatis-capital-invest" />);
    expect(labelsOf()).toEqual(["Mission", "Livrables", "Galerie"]);
  });

  it("opens on the first stage and hides the others", () => {
    render(<ProductDetail lang="fr" slug="tala" />);
    const tabs = screen.getAllByRole("tab");
    const panels = screen.getAllByRole("tabpanel", { hidden: true });
    expect(tabs[0]?.getAttribute("aria-selected")).toBe("true");
    expect(panels[0]?.hasAttribute("hidden")).toBe(false);
    expect(Array.from(panels.slice(1), (panel) => panel.hasAttribute("hidden"))).toEqual([true, true, true, true]);
  });

  it("writes each stage under its tab with its own title", () => {
    render(<ProductDetail lang="fr" slug="tala" />);
    const panels = screen.getAllByRole("tabpanel", { hidden: true });
    expect(Array.from(panels.slice(0, 4), (panel) => panel.querySelector("h2")?.textContent)).toEqual(["Le défi", "La mission", "Nos choix de conception", "Les écrans"]);
  });

  it("puts the fact cards under the mission and the pictures under the gallery", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const panels = screen.getAllByRole("tabpanel", { hidden: true });
    expect(panels[1]?.querySelector("[data-part='fact-card']")).not.toBeNull();
    expect(panels[0]?.querySelector("[data-part='fact-card']")).toBeNull();
    expect(panels[4]?.querySelector("[data-part='bento']")).not.toBeNull();
    expect(container.querySelectorAll("[data-part='bento']")).toHaveLength(1);
  });

  it("swaps the panels when a tab is chosen", () => {
    render(<ProductDetail lang="fr" slug="tala" />);
    fireEvent.click(screen.getByRole("tab", { name: /^Galerie/ }));
    const panels = screen.getAllByRole("tabpanel", { hidden: true });
    expect(screen.getByRole("tab", { name: /^Galerie/ }).getAttribute("aria-selected")).toBe("true");
    expect(panels[4]?.hasAttribute("hidden")).toBe(false);
    expect(panels[0]?.hasAttribute("hidden")).toBe(true);
  });

  it("links each tab to its panel, and gives the chosen tab the only tab stop", () => {
    render(<ProductDetail lang="fr" slug="tala" />);
    const tabs = screen.getAllByRole("tab");
    const panels = screen.getAllByRole("tabpanel", { hidden: true });
    expect(tabs[2]?.getAttribute("aria-controls")).toBe(panels[2]?.id);
    expect(panels[2]?.getAttribute("aria-labelledby")).toBe(tabs[2]?.id);
    expect(Array.from(tabs, (tab) => tab.getAttribute("tabindex"))).toEqual(["0", "-1", "-1", "-1", "-1"]);
  });

  it("moves with the keyboard, takes the focus along and goes round", () => {
    render(<ProductDetail lang="fr" slug="tala" />);
    const tabs = screen.getAllByRole("tab");
    tabs[0]?.focus();
    fireEvent.keyDown(tabs[0] as HTMLElement, { key: "ArrowRight" });
    expect(tabs[1]?.getAttribute("aria-selected")).toBe("true");
    expect(document.activeElement).toBe(tabs[1]);
    fireEvent.keyDown(tabs[1] as HTMLElement, { key: "End" });
    expect(tabs[4]?.getAttribute("aria-selected")).toBe("true");
    fireEvent.keyDown(tabs[4] as HTMLElement, { key: "ArrowRight" });
    expect(tabs[0]?.getAttribute("aria-selected")).toBe("true");
    fireEvent.keyDown(tabs[0] as HTMLElement, { key: "ArrowLeft" });
    expect(tabs[4]?.getAttribute("aria-selected")).toBe("true");
  });

  it("draws real tabs: a thin line under the whole bar and a thicker line under the chosen tab", () => {
    render(<ProductDetail lang="fr" slug="tala" />);
    const [first, second] = screen.getAllByRole("tab");
    expect(screen.getByRole("tablist").className).toContain("border-b");
    expect(first?.className).toContain("border-b-2");
    expect(first?.className).toContain("border-night");
    expect(second?.className).toContain("border-transparent");
    expect(first?.className).not.toContain("pill-shape");
    expect(first?.className).toContain("py-3");
  });

  it("keeps the bar usable with five tabs, scrolling sideways on a small screen", () => {
    render(<ProductDetail lang="fr" slug="tala" />);
    expect(screen.getByRole("tablist").className).toContain("overflow-x-auto");
  });

  it("puts a count badge beside each label: the sections of the stage, the pictures of the gallery", () => {
    render(<ProductDetail lang="fr" slug="tala" />);
    expect(badgesOf()).toEqual(["1", "1", "1", "1", "5"]);
  });

  it("darkens the badge of the chosen tab only", () => {
    render(<ProductDetail lang="fr" slug="tala" />);
    const badge = (position: number) => screen.getAllByRole("tab")[position]?.querySelector("[data-part='tab-badge']");
    expect(badge(0)?.className).toContain("bg-night");
    expect(badge(1)?.className).not.toContain("bg-night");
    fireEvent.click(screen.getByRole("tab", { name: /^Galerie/ }));
    expect(badge(4)?.className).toContain("bg-night");
  });

  it("works for a project and in English", () => {
    at("/en/work/yano");
    render(<WorkDetail lang="en" slug="yano" />);
    expect(screen.getByRole("tablist", { name: "Page sections" })).toBeTruthy();
    expect(labelsOf()).toEqual(["Mission", "Design", "Deliverables", "Gallery"]);
  });

  it("names the Problem stage in English for a product", () => {
    at("/en/products/pro");
    render(<ProductDetail lang="en" slug="pro" />);
    expect(labelsOf()).toEqual(["Problem", "Mission", "Design", "Deliverables", "Gallery"]);
  });

  it("shows no tabs on a page without pictures or stages", () => {
    const { container } = render(<ServiceDetail lang="fr" slug="ux-design" />);
    expect(screen.queryByRole("tablist")).toBeNull();
    expect(container.querySelectorAll("[role='tabpanel']")).toHaveLength(0);
    expect(container.querySelector("h1")).not.toBeNull();
  });
});
