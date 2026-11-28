import { describe, expect, it } from "vitest";
import { brandEdge, brandLight, brandShades, hexToHsl } from "@/shared/utils/brand-shades.util.ts";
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

describe("brand tones", () => {
  it("gives a background very close to white, but not white", () => {
    const [, , light] = hexToHsl(brandLight("#7853FF"));
    expect(light).toBeGreaterThan(0.94);
    expect(light).toBeLessThan(0.99);
    expect(brandLight("#7853FF").toLowerCase()).not.toBe("#ffffff");
  });

  it("gives an edge so close to white that it stays discreet, a little deeper than the background", () => {
    const [, , light] = hexToHsl(brandEdge("#7853FF"));
    expect(light).toBeGreaterThan(0.92);
    expect(light).toBeLessThan(hexToHsl(brandLight("#7853FF"))[2]);
  });

  it("keeps the hue of the brand colour, so both tones stay close to the logo", () => {
    const [hue] = hexToHsl("#7853FF");
    for (const tone of [brandLight("#7853FF"), brandEdge("#7853FF")]) {
      const gap = Math.abs((hexToHsl(tone)[0] ?? 0) - (hue ?? 0));
      expect(Math.min(gap, 360 - gap)).toBeLessThanOrEqual(4);
    }
  });

  it("stays a colour even for a very dark brand", () => {
    expect(brandLight("#273879")).toMatch(/^#[0-9a-f]{6}$/i);
    expect(brandEdge("#273879").toLowerCase()).not.toBe("#ffffff");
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
