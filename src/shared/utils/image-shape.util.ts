import type { DetailImage } from "@/shared/types";

/** Tells a phone screen, taller than it is wide, from a wide picture. */
export function isPortrait(image: DetailImage): boolean {
  return image.height > image.width;
}

/** Sizes a slide: a phone screen keeps the width of an iPhone, a wide picture takes most of the row. */
export function slideClass(image: DetailImage): string {
  return isPortrait(image) ? "shrink-0 snap-start w-[min(390px,80%)]" : "shrink-0 snap-start basis-[85%]";
}
