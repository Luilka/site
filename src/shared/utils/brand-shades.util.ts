import { luminance } from "@/shared/utils/contrast.util.ts";

function channels(hex: string): number[] {
  return [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255);
}

function hueOf([red, green, blue]: number[], max: number, delta: number): number {
  if (delta === 0) return 0;
  if (max === red) return (((green - blue) / delta) % 6) * 60;
  if (max === green) return ((blue - red) / delta + 2) * 60;
  return ((red - green) / delta + 4) * 60;
}

/** Reads a hex colour as hue in degrees, saturation and lightness from 0 to 1. */
export function hexToHsl(hex: string): [number, number, number] {
  const rgb = channels(hex);
  const max = Math.max(...rgb);
  const delta = max - Math.min(...rgb);
  const light = (max + Math.min(...rgb)) / 2;
  const saturation = delta === 0 ? 0 : delta / (1 - Math.abs(2 * light - 1));
  return [(hueOf(rgb, max, delta) + 360) % 360, saturation, light];
}

function hslToHex(hue: number, saturation: number, light: number): string {
  const span = saturation * Math.min(light, 1 - light);
  const part = (n: number) => light - span * Math.max(-1, Math.min(((n + hue / 30) % 12) - 3, 9 - ((n + hue / 30) % 12), 1));
  return `#${[0, 8, 4].map((n) => Math.round(part(n) * 255).toString(16).padStart(2, "0")).join("")}`;
}

function shift(hex: string, hueShift: number, lightShift: number): string {
  const [hue, saturation, light] = hexToHsl(hex);
  return hslToHex((hue + hueShift + 360) % 360, saturation, Math.min(0.92, Math.max(0.4, light + lightShift)));
}

/** Lifts a brand colour to one vivid level for every brand, keeping its hue and light enough for dark text. */
export function brandVivid(main: string): string {
  const [hue, saturation] = hexToHsl(main);
  const vivid = Math.min(0.9, Math.max(0.75, saturation));
  let light = 0.65;
  while (luminance(hslToHex(hue, vivid, light)) < 0.34 && light < 0.85) light += 0.02;
  return hslToHex(hue, vivid, light);
}

/** Gives the vivid brand colour and three close shades: a neighbour on each side of its hue and a lighter one. */
export function brandShades(main: string): string[] {
  const base = brandVivid(main);
  return [base, shift(base, -14, 0.08), shift(base, 14, -0.08), shift(base, 0, 0.14)];
}

function tone(main: string, light: number): string {
  const [hue, saturation] = hexToHsl(main);
  return hslToHex(hue, Math.min(0.7, Math.max(0.6, saturation)), light);
}

/** Gives a very dark ink with the hue of the brand colour, to write text on its light background. */
export function brandInk(main: string): string {
  return hslToHex(hexToHsl(main)[0], 0.5, 0.08);
}

/** Gives a light background tinted with the hue of the brand colour, not too white. */
export function brandLight(main: string): string {
  return tone(main, 0.9);
}

/** Gives an edge colour a little deeper than the background, to stay discreet. */
export function brandEdge(main: string): string {
  return tone(main, 0.85);
}

/** Gives the gradient of an app icon: a lighter shade of the brand at the top, a deeper one at the bottom. */
export function brandGradient(main: string): string {
  return `linear-gradient(160deg, ${shift(main, -8, 0.14)}, ${shift(main, 8, -0.1)})`;
}
