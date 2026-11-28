import type { CaptionedImage, DetailFeature, DetailSection, FeatureSplit } from "@/shared/types";

/** Pairs each text section with the picture of the same position and keeps the pictures left over. */
export function splitFeatures(sections: readonly DetailSection[], images: readonly CaptionedImage[]): FeatureSplit {
  const features: DetailFeature[] = Array.from(sections, (section, index) => ({ section, image: images[index] }));
  return { features, rest: images.slice(sections.length) };
}
