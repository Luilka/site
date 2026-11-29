import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/content/detail-links.json", () => ({ default: { products: {}, work: { yano: { url: "https://www.yano.app/", date: "2025-03" } } } }));

describe("date of a work", () => {
  it("adds the date to the fact strip, written in the language of the page", async () => {
    const { default: WorkDetail } = await import("@/routes/[lang]/work/[slug].tsx");
    const { container } = render(<WorkDetail lang="fr" slug="yano" />);
    const items = Array.from(container.querySelectorAll("[data-part='fact-item']"), (node) => node.textContent);
    expect(items.at(-1)).toBe("Datemars 2025");
  });

  it("adds no date when none is written", async () => {
    const { default: ProductDetail } = await import("@/routes/[lang]/products/[slug].tsx");
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    expect(Array.from(container.querySelectorAll("[data-part='fact-item']"), (node) => node.textContent).join("")).not.toContain("Date");
  });
});
