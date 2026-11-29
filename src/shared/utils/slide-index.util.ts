/** Tells which slide a scrolled track is showing, from its scroll position and the width of one view. */
export function slideIndex(scrollLeft: number, width: number, count: number): number {
  if (width <= 0) return 0;
  return clampSlide(Math.round(scrollLeft / width), count);
}

/** Measures the distance between two slides of a track, or the width of the track when it cannot be measured. */
export function slideStep(track: HTMLElement): number {
  const [first, second] = [track.children[0], track.children[1]] as (HTMLElement | undefined)[];
  return (second?.offsetLeft ?? 0) - (first?.offsetLeft ?? 0) || track.clientWidth;
}

/** Scrolls a track to a slide, without animation for people who asked for less motion. */
export function scrollToSlide(track: HTMLElement | null, index: number): void {
  const calm = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  track?.scrollTo?.({ left: index * slideStep(track), behavior: calm ? "auto" : "smooth" });
}

/** Keeps a slide number inside the slides that exist. */
export function clampSlide(index: number, count: number): number {
  return Math.min(Math.max(index, 0), count - 1);
}
