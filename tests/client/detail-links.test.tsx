import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import ProductDetail from "@/routes/[lang]/products/[slug].tsx";
import WorkDetail from "@/routes/[lang]/work/[slug].tsx";
import { formatDetailDate } from "@/shared/utils/format-detail-date.util.ts";

function at(pathname: string): void {
  (globalThis as Record<string, unknown>).__NEXY_LOCATION__ = { pathname, search: "", hash: "", params: {} };
}

afterEach(() => at("/fr"));

describe("formatDetailDate", () => {
  it("writes a year as it is, and a month with its name in the language", () => {
    expect(formatDetailDate("2025", "fr")).toBe("2025");
    expect(formatDetailDate("2025-03", "fr")).toBe("mars 2025");
    expect(formatDetailDate("2025-03", "en")).toBe("March 2025");
  });
});

describe("official site", () => {
  it("links to the official site of a work that has one, in a new tab", () => {
    render(<WorkDetail lang="fr" slug="yano" />);
    const link = screen.getByRole("link", { name: /Voir le site officiel/ });
    expect(link.getAttribute("href")).toBe("https://www.yano.app/");
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
  });

  it("writes the link in English too", () => {
    at("/en/work/yano");
    render(<WorkDetail lang="en" slug="yano" />);
    expect(screen.getByRole("link", { name: /Visit the official site/ })).toBeTruthy();
  });

  it("shows no link where no official site is known, so none is invented", () => {
    render(<ProductDetail lang="fr" slug="tala" />);
    expect(screen.queryByRole("link", { name: /site officiel/ })).toBeNull();
  });

  it("keeps the link in the hero actions, before the way back", () => {
    const { container } = render(<WorkDetail lang="fr" slug="yano" />);
    const links = Array.from(container.querySelectorAll("[data-part='detail-actions'] a"), (node) => node.textContent);
    expect(links[1]).toContain("site officiel");
    expect(links[2]).toBe("Nos réalisations");
  });
});
