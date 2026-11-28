import { describe, expect, it } from "vitest";
import slugs from "@/content/details.json";
import { findDetail } from "@/content/detail-models.content.ts";
import { contrastRatio, mixWhite } from "@/shared/utils/contrast.util.ts";
import { hexToHsl } from "@/shared/utils/brand-shades.util.ts";
import type { DetailKind, DetailModel } from "@/shared/types";

const BRANDED: readonly [DetailKind, string][] = [
  ...Array.from(slugs.work, (slug): [DetailKind, string] => ["work", slug]),
  ...Array.from(slugs.products, (slug): [DetailKind, string] => ["products", slug]),
];

const models = (): DetailModel[] => Array.from(BRANDED, ([kind, slug]) => findDetail("fr", kind, slug) as DetailModel);

const surfaces = (model: DetailModel): string[] => [mixWhite(model.tone ?? "#ffffff", 0.15), ...Array.from(model.shapes, (shape) => mixWhite(shape.color, 0.15))];

describe("hero contrast", () => {
  it("gives every project and product a text colour", () => {
    expect(models().every((model) => /^#[0-9a-f]{6}$/i.test(model.ink ?? ""))).toBe(true);
  });

  it("keeps the text readable on the background and on every shape, at the AA level of 4.5", () => {
    for (const model of models()) {
      for (const surface of surfaces(model)) {
        expect(contrastRatio(model.ink ?? "#000000", surface), `${model.title} on ${surface}`).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  it("varies the text colour from one brand to another", () => {
    expect(new Set(Array.from(models(), (model) => model.ink)).size).toBeGreaterThanOrEqual(3);
  });

  it("gives every brand shapes as vivid as the ones of Pro, whatever its colour", () => {
    for (const model of models()) {
      for (const shape of model.shapes) {
        const [, saturation, light] = hexToHsl(shape.color);
        expect(saturation, `${model.title} ${shape.color}`).toBeGreaterThanOrEqual(0.6);
        expect(light, `${model.title} ${shape.color}`).toBeGreaterThanOrEqual(0.5);
      }
    }
  });
});
