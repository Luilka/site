import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FigureCard } from "@/components/cards.tsx";
import { isPortrait, slideClass } from "@/shared/utils/image-shape.util.ts";

const phone = { src: "/images/gallery/screen.webp", width: 390, height: 844 };
const wide = { src: "/images/gallery/wide.webp", width: 1200, height: 880 };

describe("image shape", () => {
  it("tells a phone screen, taller than wide, from a wide picture", () => {
    expect(isPortrait(phone)).toBe(true);
    expect(isPortrait(wide)).toBe(false);
    expect(isPortrait({ ...wide, width: 880, height: 880 })).toBe(false);
  });

  it("gives a phone screen the width of an iPhone, and a wide picture most of the row", () => {
    expect(slideClass(phone)).toContain("w-[min(390px,80%)]");
    expect(slideClass(wide)).toContain("basis-[85%]");
    expect(slideClass(phone)).toContain("snap-start");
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
