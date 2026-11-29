/** Shares the pictures between the stages of the process as evenly as possible, the first stages taking the extra ones. */
export function spreadImages<T>(images: readonly T[], stages: number): T[][] {
  const size = Math.floor(images.length / Math.max(stages, 1));
  const extra = images.length % Math.max(stages, 1);
  return Array.from({ length: stages }, (_, stage) => {
    const start = stage * size + Math.min(stage, extra);
    return images.slice(start, start + size + (stage < extra ? 1 : 0));
  });
}
