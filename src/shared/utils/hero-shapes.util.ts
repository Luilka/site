import type { HeroShape } from "@/shared/types";

const RADII: readonly string[] = ["50%", "28%", "12%"];

const CORNERS: readonly (readonly [number, number])[] = [[-6, -25], [92, -25], [-6, 65], [92, 65]];

function hashSeed(seed: string): number {
  return Array.from(seed).reduce((hash, letter) => Math.imul(hash ^ letter.charCodeAt(0), 16777619) >>> 0, 2166136261);
}

function randomFrom(seed: string): () => number {
  let state = hashSeed(seed);
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    const mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    const spread = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((spread ^ (spread >>> 14)) >>> 0) / 4294967296;
  };
}

function place(index: number, next: () => number): readonly [number, number] {
  const corner = CORNERS[index];
  return corner ?? [Math.round(next() * 100) - 5, Math.round(next() * 60) - 20];
}

function shapeAt(index: number, colors: readonly string[], next: () => number): HeroShape {
  const [left, top] = place(index, next);
  const size = 70 + Math.round(next() * 120);
  const radius = RADII[Math.floor(next() * RADII.length)] ?? "50%";
  return { color: colors[index % colors.length] ?? "", left, top, size, radius, rotate: Math.round(next() * 90) };
}

/** Draws six shapes in the given colours: one on each corner and two elsewhere, so room is left empty. The same seed always gives the same shapes. */
export function heroShapes(seed: string, colors: readonly string[]): HeroShape[] {
  const next = randomFrom(seed);
  return Array.from({ length: 6 }, (_, index) => shapeAt(index, colors, next));
}
