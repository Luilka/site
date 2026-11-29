import { act, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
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
    expect(labelsOf(container)).toEqual(["Contexte", "Mission", "Conception", "Livrables"]);
  });

  it("only lists the stages a project has something to say about", () => {
    const yano = render(<WorkDetail lang="fr" slug="yano" />);
    expect(labelsOf(yano.container)).toEqual(["Mission", "Conception", "Livrables"]);
    yano.unmount();
    const privatis = render(<WorkDetail lang="fr" slug="privatis-capital-invest" />);
    expect(labelsOf(privatis.container)).toEqual(["Mission", "Livrables"]);
  });

  it("shows everything at once, nothing hidden", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    expect(container.querySelectorAll("[hidden]")).toHaveLength(0);
    expect(container.querySelectorAll("[data-part='detail-block']")).toHaveLength(4);
  });

  it("goes from the hero to the fact strip, the cover, then the first stage", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const part = (name: string) => container.querySelector(`[data-part='${name}']`);
    expect(after(part("detail-hero"), part("fact-strip"))).toBe(true);
    expect(after(part("fact-strip"), part("cover"))).toBe(true);
    expect(after(part("cover"), part("stage-label"))).toBe(true);
  });

  it("follows each stage with its own picture instead of piling them at the end", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const stages = Array.from(container.querySelectorAll("[data-part='stage']"));
    expect(Array.from(stages, (stage) => stage.querySelectorAll("figure").length)).toEqual([1, 1, 1, 1]);
    expect(container.querySelector("[data-part='bento']")).toBeNull();
    expect(Array.from(stages, (stage) => stage.lastElementChild?.tagName)).toEqual(["DIV", "DIV", "DIV", "DIV"]);
  });

  it("shares the pictures between the stages, two each when there are four for two stages", () => {
    const { container } = render(<WorkDetail lang="fr" slug="privatis-capital-invest" />);
    const stages = container.querySelectorAll("[data-part='stage']");
    expect(stages[0]?.querySelectorAll("figure")).toHaveLength(2);
    expect(stages[1]?.querySelectorAll("figure")).toHaveLength(2);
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

  it("sets the context of Pro: a mix of LinkedIn and TikTok, for users in Congo and Africa", () => {
    const { container } = render(<ProductDetail lang="fr" slug="pro" />);
    const first = container.querySelector("[data-part='detail-block']") as HTMLElement;
    expect(first.textContent).toContain("LinkedIn");
    expect(first.textContent).toContain("TikTok");
    expect(first.textContent).toContain("Congo");
    expect(first.textContent).not.toContain("Pro répond");
  });

  it("backs the approach of Pro with a study stage between the context and the mission", () => {
    const { container } = render(<ProductDetail lang="fr" slug="pro" />);
    expect(labelsOf(container)).toEqual(["Contexte", "Étude", "Mission", "Conception", "Livrables"]);
    const study = screen.getByRole("region", { name: "Étude" });
    expect(study.id).toBe("stage-research");
    expect(study.textContent).toContain("L'étude du marché et de la concurrence");
    expect(study.textContent).toContain("LinkedIn");
    expect(study.textContent).toContain("TikTok");
    expect(study.textContent).toContain("grande majorité");
  });

  it("adds the study to the index and keeps it out of the products that have none", () => {
    render(<ProductDetail lang="fr" slug="pro" />);
    const links = within(screen.getByRole("navigation", { name: "Sur cette page" })).getAllByRole("link");
    expect(links[1]?.textContent).toBe("Étude");
    expect(links[1]?.getAttribute("href")).toBe("#stage-research");
  });

  it("names the study in English", () => {
    at("/en/products/pro");
    const { container } = render(<ProductDetail lang="en" slug="pro" />);
    expect(labelsOf(container)).toEqual(["Context", "Research", "Mission", "Design", "Deliverables"]);
  });

  it("names each stage as a region of the page, reachable by its own id", () => {
    render(<ProductDetail lang="fr" slug="tala" />);
    expect(screen.getByRole("region", { name: "Contexte" }).id).toBe("stage-problem");
    expect(screen.getByRole("region", { name: "Livrables" }).id).toBe("stage-deliverables");
  });

  it("offers an index of the stages, the first one marked as current", () => {
    render(<ProductDetail lang="fr" slug="tala" />);
    const links = within(screen.getByRole("navigation", { name: "Sur cette page" })).getAllByRole("link");
    expect(Array.from(links, (link) => link.textContent)).toEqual(["Contexte", "Mission", "Conception", "Livrables"]);
    expect(links[0]?.getAttribute("href")).toBe("#stage-problem");
    expect(links[0]?.closest("li")?.getAttribute("aria-current")).toBe("true");
    expect(links[1]?.closest("li")?.getAttribute("aria-current")).toBeNull();
  });

  it("keeps the index on the left for wide screens only, and sticky", () => {
    render(<ProductDetail lang="fr" slug="tala" />);
    const nav = screen.getByRole("navigation", { name: "Sur cette page" });
    expect(nav.className).toContain("max-[1100px]:hidden");
    expect(nav.className).toContain("sticky");
  });

  it("moves the mark when the reader reaches another stage", () => {
    let callback: (entries: unknown[]) => void = () => undefined;
    vi.stubGlobal("IntersectionObserver", class { constructor(cb: typeof callback) { callback = cb; } observe() {} disconnect() {} });
    render(<ProductDetail lang="fr" slug="tala" />);
    act(() => callback([{ isIntersecting: true, target: { id: "stage-design" } }]));
    const links = within(screen.getByRole("navigation", { name: "Sur cette page" })).getAllByRole("link");
    expect(links[2]?.closest("li")?.getAttribute("aria-current")).toBe("true");
    expect(links[0]?.closest("li")?.getAttribute("aria-current")).toBeNull();
    vi.unstubAllGlobals();
  });

  it("works in English", () => {
    at("/en/products/tala");
    const { container } = render(<ProductDetail lang="en" slug="tala" />);
    expect(labelsOf(container)).toEqual(["Context", "Mission", "Design", "Deliverables"]);
  });

  it("shows no stage on a page without pictures or text", () => {
    const { container } = render(<ServiceDetail lang="fr" slug="ux-design" />);
    expect(labelsOf(container)).toEqual([]);
    expect(screen.queryByRole("navigation", { name: "Sur cette page" })).toBeNull();
    expect(container.querySelector("h1")).not.toBeNull();
  });
});
