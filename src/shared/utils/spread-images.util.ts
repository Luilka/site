/** Hands the pictures out to the stages of the process, one each in order, the last stage showing the screens and taking what is left. */
export function spreadImages<T>(images: readonly T[], stages: number): T[][] {
  const slots: T[][] = Array.from({ length: stages }, () => []);
  images.forEach((image, position) => slots[Math.min(position, stages - 1)]?.push(image));
  return slots;
}
