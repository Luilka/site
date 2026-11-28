import { describe, expect, it } from "vitest";
import { brandDark, brandShades, hexToHsl } from "@/shared/utils/brand-shades.util.ts";
import { heroShapes } from "@/shared/utils/hero-shapes.util.ts";

const COLORS = ["#7853FF", "#9B7DFF", "#5B3AE0", "#B7A0FF"];

describe("brand shades", () => {
  it("starts with the brand colour and gives four distinct colours", () => {
    const shades = brandShades("#7853FF");
    expect(shades[0]).toBe("#7853FF");
    expect(shades).toHaveLength(4);
    expect(new Set(shades.map((item) => item.toLowerCase())).size).toBe(4);
    expect(shades.every((item) => /^#[0-9a-f]{6}$/i.test(item))).toBe(true);
  });

  it("stays close to the brand colour, within twenty degrees of hue", () => {
    const [hue] = hexToHsl("#7853FF");
    for (const shade of brandShades("#7853FF")) {
      const gap = Math.abs((hexToHsl(shade)[0] ?? 0) - (hue ?? 0));
      expect(Math.min(gap, 360 - gap)).toBeLessThanOrEqual(20);
    }
  });

  it("reads grey as having no saturation", () => {
    expect(hexToHsl("#808080")[1]).toBe(0);
  });
});

describe("brand dark", () => {
  it("gives a dark tone of the brand, neither black nor white", () => {
    const [, , light] = hexToHsl(brandDark("#7853FF"));
    expect(light).toBeGreaterThan(0.08);
    expect(light).toBeLessThanOrEqual(0.2);
  });

  it("keeps the hue of the brand colour, so the tone stays close to the logo", () => {
    const [hue] = hexToHsl("#7853FF");
    const gap = Math.abs((hexToHsl(brandDark("#7853FF"))[0] ?? 0) - (hue ?? 0));
    expect(Math.min(gap, 360 - gap)).toBeLessThanOrEqual(4);
  });

  it("stays a colour even for a very dark brand", () => {
    expect(brandDark("#273879")).toMatch(/^#[0-9a-f]{6}$/i);
    expect(brandDark("#273879")).not.toBe("#000000");
  });
});

describe("hero shapes", () => {
  it("draws the same shapes for the same title, so the page does not change between renders", () => {
    expect(heroShapes("Yano", COLORS)).toEqual(heroShapes("Yano", COLORS));
  });

  it("draws other shapes for another title", () => {
    expect(heroShapes("Yano", COLORS)).not.toEqual(heroShapes("Tala", COLORS));
  });

  it("draws seven shapes in the colours it is given, sized and rounded within bounds", () => {
    const shapes = heroShapes("Yano", COLORS);
    expect(shapes).toHaveLength(7);
    for (const shape of shapes) {
      expect(COLORS).toContain(shape.color);
      expect(shape.size).toBeGreaterThanOrEqual(80);
      expect(shape.size).toBeLessThanOrEqual(260);
      expect(["50%", "28%", "12%"]).toContain(shape.radius);
    }
  });

  it("uses every colour, so the banner is not a single tone", () => {
    expect(new Set(Array.from(heroShapes("Yano", COLORS), (shape) => shape.color)).size).toBe(4);
  });
});
