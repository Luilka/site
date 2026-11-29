import { useRef, useState } from "react";
import { clampSlide, scrollToSlide, slideIndex, slideStep } from "@/shared/utils/slide-index.util.ts";
import type { CarouselState } from "@/shared/types";

/** Holds the slide shown by a scroll-snap track, moved by buttons or by hand. */
export function useCarousel(count: number): CarouselState {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const go = (to: number) => {
    setIndex(clampSlide(to, count));
    scrollToSlide(track.current, clampSlide(to, count));
  };
  const onScroll = () => track.current && setIndex(slideIndex(track.current.scrollLeft, slideStep(track.current), count));
  return { track, index, go, onScroll };
}
