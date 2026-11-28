import { describe, expect, it } from "vitest";
import { contrastRatio, luminance, mixWhite, readableInk } from "@/shared/utils/contrast.util.ts";

describe("contrast", () => {
  it("reads white as full light and black as none", () => {
    expect(luminance("#ffffff")).toBeCloseTo(1, 5);
    expect(luminance("#000000")).toBeCloseTo(0, 5);
  });

  it("gives 21 between black and white, and 1 between a colour and itself", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 3);
    expect(contrastRatio("#7853ff", "#7853ff")).toBeCloseTo(1, 5);
  });

  it("is the same whichever colour comes first", () => {
    expect(contrastRatio("#123456", "#fedcba")).toBeCloseTo(contrastRatio("#fedcba", "#123456"), 8);
  });

  it("mixes a colour with white by the given share", () => {
    expect(mixWhite("#000000", 0.5)).toMatch(/^#(7f|80){3}$/);
    expect(mixWhite("#123456", 0)).toBe("#123456");
    expect(mixWhite("#123456", 1)).toBe("#ffffff");
  });
});

describe("readable ink", () => {
  it("picks the dark ink on light surfaces", () => {
    expect(readableInk(["#f7ddd6", "#f0a090"], ["#1a0f0c", "#ffffff"])).toBe("#1a0f0c");
  });

  it("picks the light ink on dark surfaces", () => {
    expect(readableInk(["#10203f", "#1b2f5c"], ["#0b1020", "#ffffff"])).toBe("#ffffff");
  });

  it("judges an ink by its worst surface, not its best one", () => {
    expect(readableInk(["#ffffff", "#808080"], ["#000000", "#ffffff"])).toBe("#000000");
  });
});
