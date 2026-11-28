import { describe, expect, it } from "vitest";
import { brandEdge, brandGradient, brandInk, brandLight, brandShades, brandVivid, hexToHsl } from "@/shared/utils/brand-shades.util.ts";
import { heroShapes } from "@/shared/utils/hero-shapes.util.ts";

const COLORS = ["#7853FF", "#9B7DFF", "#5B3AE0", "#B7A0FF"];

describe("brand vivid", () => {
  it("lifts any brand colour to the same vivid level, keeping its hue", () => {
    for (const main of ["#273879", "#6E5FC1", "#EE7E60", "#4F7CFF", "#7853FF"]) {
      const [hue, saturation, light] = hexToHsl(brandVivid(main));
      expect(saturation).toBeGreaterThanOrEqual(0.74);
      expect(light).toBeGreaterThan(0.6);
      expect(light).toBeLessThan(0.9);
      const gap = Math.abs(hue - (hexToHsl(main)[0] ?? 0));
      expect(Math.min(gap, 360 - gap)).toBeLessThanOrEqual(4);
    }
  });
});

describe("brand shades", () => {
  it("starts with the vivid colour and gives four distinct colours", () => {
    const shades = brandShades("#7853FF");
    expect(shades[0]).toBe(brandVivid("#7853FF"));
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

describe("brand ink", () => {
  it("is a very dark shade with the hue of the brand", () => {
    const [hue, , light] = hexToHsl(brandInk("#EE7E60"));
    expect(light).toBeLessThan(0.15);
    expect(Math.min(Math.abs(hue - (hexToHsl("#EE7E60")[0] ?? 0)), 360)).toBeLessThanOrEqual(4);
  });
});

describe("brand tones", () => {
  it("gives a background that is tinted, not too white, but still light", () => {
    const [, , light] = hexToHsl(brandLight("#7853FF"));
    expect(light).toBeGreaterThan(0.86);
    expect(light).toBeLessThan(0.94);
  });

  it("gives an edge a little deeper than the background, so it stays discreet", () => {
    const [, , light] = hexToHsl(brandEdge("#7853FF"));
    expect(light).toBeLessThan(hexToHsl(brandLight("#7853FF"))[2]);
    expect(hexToHsl(brandLight("#7853FF"))[2] - light).toBeLessThan(0.08);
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

describe("brand gradient", () => {
  it("goes from a lighter to a deeper shade of the brand, like an app icon", () => {
    const [from, to] = brandGradient("#7853FF").match(/#[0-9a-f]{6}/gi) ?? [];
    expect(brandGradient("#7853FF")).toMatch(/^linear-gradient\(160deg, #[0-9a-f]{6}, #[0-9a-f]{6}\)$/i);
    expect(hexToHsl(from ?? "")[2]).toBeGreaterThan(hexToHsl(to ?? "")[2]);
  });
});

describe("hero shapes", () => {
  it("draws the same shapes for the same title, so the page does not change between renders", () => {
    expect(heroShapes("Yano", COLORS)).toEqual(heroShapes("Yano", COLORS));
  });

  it("draws other shapes for another title", () => {
    expect(heroShapes("Yano", COLORS)).not.toEqual(heroShapes("Tala", COLORS));
  });

  it("draws six shapes in the colours it is given, sized and rounded within bounds", () => {
    const shapes = heroShapes("Yano", COLORS);
    expect(shapes).toHaveLength(6);
    for (const shape of shapes) {
      expect(COLORS).toContain(shape.color);
      expect(shape.size).toBeGreaterThanOrEqual(70);
      expect(shape.size).toBeLessThanOrEqual(190);
      expect(["50%", "28%", "12%"]).toContain(shape.radius);
    }
  });

  it("anchors one shape on each corner, partly cropped, so the corners are never empty", () => {
    const corners = heroShapes("Yano", COLORS).slice(0, 4);
    expect(Array.from(corners, (shape) => [shape.left <= 0, shape.top <= -10])).toEqual([[true, true], [false, true], [true, false], [false, false]]);
    expect(corners[1]?.left).toBeGreaterThanOrEqual(90);
    expect(corners[3]?.top).toBeGreaterThanOrEqual(55);
  });

  it("leaves room: the six shapes cover well under half of the banner, so some of it stays empty", () => {
    const area = heroShapes("Yano", COLORS).reduce((total, shape) => total + shape.size * shape.size, 0);
    expect(area).toBeLessThan(0.5 * 1100 * 260 * 2);
    expect(heroShapes("Yano", COLORS).slice(4)).toHaveLength(2);
  });

  it("uses every colour, so the banner is not a single tone", () => {
    expect(new Set(Array.from(heroShapes("Yano", COLORS), (shape) => shape.color)).size).toBe(4);
  });
});
