import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FigureCard } from "@/components/cards.tsx";
import { StageImages } from "@/components/sections.tsx";
import { arePhoneScreens, isPortrait } from "@/shared/utils/image-shape.util.ts";

const phone = { src: "/images/gallery/screen.webp", width: 390, height: 844 };
const wide = { src: "/images/gallery/wide.webp", width: 1200, height: 880 };

describe("image shape", () => {
  it("tells a phone screen, taller than wide, from a wide picture", () => {
    expect(isPortrait(phone)).toBe(true);
    expect(isPortrait(wide)).toBe(false);
    expect(isPortrait({ ...wide, width: 880, height: 880 })).toBe(false);
  });

  it("tells a set of phone screens from a mixed or wide set", () => {
    expect(arePhoneScreens([phone, phone])).toBe(true);
    expect(arePhoneScreens([phone, wide])).toBe(false);
    expect(arePhoneScreens([wide])).toBe(false);
    expect(arePhoneScreens([])).toBe(false);
  });
});

describe("phone screens of a stage", () => {
  it("lays them in a small grid, like the screenshots of a store page, not in a carousel", () => {
    const { container } = render(<StageImages images={[phone, { ...phone, src: "/b.webp" }, { ...phone, src: "/c.webp" }]} />);
    const grid = container.querySelector("[data-part='phone-grid']") as HTMLElement;
    expect(grid.querySelectorAll("figure")).toHaveLength(3);
    expect(grid.className).toContain("grid");
    expect(grid.className).toContain("minmax(120px,180px)");
    expect(container.querySelector("[aria-roledescription='carousel']")).toBeNull();
  });

  it("keeps a lone phone screen small too", () => {
    const { container } = render(<StageImages images={[phone]} />);
    expect(container.querySelector("[data-part='phone-grid']")?.querySelectorAll("figure")).toHaveLength(1);
  });

  it("keeps the carousel for wide pictures", () => {
    const { container } = render(<StageImages images={[wide, { ...wide, src: "/b.webp" }]} />);
    expect(container.querySelector("[aria-roledescription='carousel']")).not.toBeNull();
    expect(container.querySelector("[data-part='phone-grid']")).toBeNull();
  });
});

describe("figure of a phone screen", () => {
  it("keeps the proportions of the screen, with no phone frame around it", () => {
    const { container } = render(<FigureCard image={phone} />);
    const figure = container.querySelector("figure") as HTMLElement;
    expect(figure.style.aspectRatio).toBe("390 / 844");
    expect(figure.className).not.toContain("aspect-[16/10]");
    expect(figure.className).toContain("overflow-hidden");
  });

  it("keeps the wide ratio for a wide picture", () => {
    const { container } = render(<FigureCard image={wide} />);
    expect((container.querySelector("figure") as HTMLElement).className).toContain("aspect-[16/10]");
  });
});
