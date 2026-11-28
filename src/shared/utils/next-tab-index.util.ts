import { wrapIndex } from "@/shared/utils/wrap-index.util.ts";

/** Gives the tab to show after a key press: the arrows step round, Home and End jump. Other keys give null. */
export function nextTabIndex(key: string, current: number, count: number): number | null {
  if (key === "ArrowRight") return wrapIndex(current + 1, count);
  if (key === "ArrowLeft") return wrapIndex(current - 1, count);
  if (key === "Home") return 0;
  return key === "End" ? count - 1 : null;
}
