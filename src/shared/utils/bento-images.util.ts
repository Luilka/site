import type { BentoImage, CaptionedImage, DetailCover } from "@/shared/types";

/** Lists the pictures of the bento grid: the cover, with its transition name, then the gallery. */
export function bentoImages(cover: DetailCover | undefined, gallery: readonly CaptionedImage[]): BentoImage[] {
  return cover ? [cover, ...gallery] : [...gallery];
}
