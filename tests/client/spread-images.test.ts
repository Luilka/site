import { afterEach, describe, expect, it, vi } from "vitest";
import { observeSections } from "@/shared/utils/observe-sections.util.ts";
import { spreadImages } from "@/shared/utils/spread-images.util.ts";

describe("spreadImages", () => {
  it("gives one picture to each stage when there are as many", () => {
    expect(spreadImages([1, 2, 3, 4], 4)).toEqual([[1], [2], [3], [4]]);
  });

  it("gives the last stage, the one that shows the screens, everything that is left", () => {
    expect(spreadImages([1, 2, 3, 4], 3)).toEqual([[1], [2], [3, 4]]);
    expect(spreadImages([1, 2, 3, 4, 5, 6], 4)).toEqual([[1], [2], [3], [4, 5, 6]]);
  });

  it("leaves the last stages without picture when there are too few", () => {
    expect(spreadImages([1, 2], 4)).toEqual([[1], [2], [], []]);
  });

  it("gives nothing when there is no stage", () => {
    expect(spreadImages([1, 2], 0)).toEqual([]);
  });
});

describe("observeSections", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("does nothing, and does not fail, without browser support", () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    expect(observeSections(["a"], () => undefined)()).toBeUndefined();
  });

  it("reports the section that enters the reading window, and stops on cleanup", () => {
    let callback: (entries: unknown[]) => void = () => undefined;
    const disconnect = vi.fn();
    const observe = vi.fn();
    vi.stubGlobal("IntersectionObserver", class { constructor(cb: typeof callback) { callback = cb; } observe = observe; disconnect = disconnect; });
    document.body.innerHTML = "<section id='a'></section><section id='b'></section>";
    const seen: string[] = [];
    const stop = observeSections(["a", "b"], (id) => seen.push(id));
    callback([{ isIntersecting: false, target: { id: "a" } }, { isIntersecting: true, target: { id: "b" } }]);
    expect(observe).toHaveBeenCalledTimes(2);
    expect(seen).toEqual(["b"]);
    stop();
    expect(disconnect).toHaveBeenCalled();
  });
});
