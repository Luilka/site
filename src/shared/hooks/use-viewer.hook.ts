import { useState } from "react";
import { wrapIndex } from "@/shared/utils/wrap-index.util.ts";
import type { ViewerState } from "@/shared/types";

/** Holds the shown picture of a viewer and the moves between pictures. */
export function useViewer(count: number): ViewerState {
  const [index, setIndex] = useState(0);
  const step = (by: number) => () => setIndex((current) => wrapIndex(current + by, count));
  return { index, select: setIndex, next: step(1), previous: step(-1) };
}
