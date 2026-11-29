import type { DetailImage } from "@/shared/types";

/** Tells a phone screen, taller than it is wide, from a wide picture. */
export function isPortrait(image: DetailImage): boolean {
  return image.height > image.width;
}

/** Tells a set made only of phone screens, which is laid out as a grid of small screens. */
export function arePhoneScreens(images: readonly DetailImage[]): boolean {
  return images.length > 0 && images.every(isPortrait);
}
