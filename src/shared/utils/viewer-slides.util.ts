import type { CaptionedImage, DetailImage } from "@/shared/types";

/** Lists the pictures of the viewer: the cover first, then the gallery. */
export function viewerSlides(cover: DetailImage | undefined, gallery: readonly CaptionedImage[]): CaptionedImage[] {
  return cover ? [cover, ...gallery] : [...gallery];
}
