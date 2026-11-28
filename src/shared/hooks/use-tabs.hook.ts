import { useRef, useState, type KeyboardEvent } from "react";
import { nextTabIndex } from "@/shared/utils/next-tab-index.util.ts";
import type { TabsState } from "@/shared/types";

function keyHandler(index: number, count: number, move: (next: number) => void) {
  return (event: KeyboardEvent<HTMLElement>) => {
    const next = nextTabIndex(event.key, index, count);
    if (next === null) return;
    event.preventDefault();
    move(next);
  };
}

/** Holds the chosen tab, moves it with the keyboard and takes the focus along. */
export function useTabs(count: number): TabsState {
  const [index, select] = useState(0);
  const nodes = useRef<(HTMLButtonElement | null)[]>([]);
  const move = (next: number) => { select(next); nodes.current[next]?.focus(); };
  const register = (position: number) => (node: HTMLButtonElement | null) => { nodes.current[position] = node; };
  return { index, select, onKeyDown: keyHandler(index, count, move), register };
}
