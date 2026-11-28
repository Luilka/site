function rgb(hex: string): number[] {
  return [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));
}

function linear(channel: number): number {
  const value = channel / 255;
  return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

/** Computes the relative luminance of a hex colour, from 0 for black to 1 for white (WCAG). */
export function luminance(hex: string): number {
  const [red, green, blue] = rgb(hex).map(linear);
  return 0.2126 * (red ?? 0) + 0.7152 * (green ?? 0) + 0.0722 * (blue ?? 0);
}

/** Computes the contrast ratio between two hex colours, from 1 to 21 (WCAG). */
export function contrastRatio(first: string, second: string): number {
  const [light, dark] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return ((light ?? 0) + 0.05) / ((dark ?? 0) + 0.05);
}

/** Mixes a hex colour with white by the given share, from 0 to 1. */
export function mixWhite(hex: string, share: number): string {
  const mixed = rgb(hex).map((channel) => Math.round(channel + (255 - channel) * share));
  return `#${mixed.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
}

function worstContrast(ink: string, surfaces: readonly string[]): number {
  return Math.min(...surfaces.map((surface) => contrastRatio(ink, surface)));
}

/** Picks the ink whose worst contrast over all the surfaces is the best. */
export function readableInk(surfaces: readonly string[], inks: readonly string[]): string {
  const ranked = [...inks].sort((a, b) => worstContrast(b, surfaces) - worstContrast(a, surfaces));
  return ranked[0] ?? "#000000";
}
