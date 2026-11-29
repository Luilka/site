import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import ProductDetail from "@/routes/[lang]/products/[slug].tsx";
import WorkDetail from "@/routes/[lang]/work/[slug].tsx";
import { slideIndex } from "@/shared/utils/slide-index.util.ts";

function at(pathname: string): void {
  (globalThis as Record<string, unknown>).__NEXY_LOCATION__ = { pathname, search: "", hash: "", params: {} };
}

afterEach(() => at("/fr"));

const carousel = (container: HTMLElement) => container.querySelector("[aria-roledescription='carousel']") as HTMLElement;

describe("slideIndex", () => {
  it("finds the slide nearest to the scroll position", () => {
    expect(slideIndex(0, 300, 3)).toBe(0);
    expect(slideIndex(160, 300, 3)).toBe(1);
    expect(slideIndex(900, 300, 3)).toBe(2);
    expect(slideIndex(10, 0, 3)).toBe(0);
  });
});

describe("stage carousel", () => {
  it("turns several pictures of a stage into one carousel, and leaves a lone picture alone", () => {
    const { container } = render(<WorkDetail lang="fr" slug="privatis-capital-invest" />);
    const stages = container.querySelectorAll("[data-part='stage']");
    expect(stages[0]?.querySelector("[aria-roledescription='carousel']")).toBeNull();
    expect(stages[0]?.querySelectorAll("figure")).toHaveLength(1);
    expect(stages[1]?.querySelector("[aria-roledescription='carousel']")).not.toBeNull();
    expect(stages[1]?.querySelectorAll("figure")).toHaveLength(3);
  });

  it("has no carousel when each stage has a single picture", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    expect(carousel(container)).toBeNull();
  });

  it("names the carousel and each slide for a screen reader", () => {
    const { container } = render(<WorkDetail lang="fr" slug="privatis-capital-invest" />);
    expect(carousel(container).getAttribute("aria-label")).toBe("Images de l'étape");
    const slides = carousel(container).querySelectorAll("[aria-roledescription='slide']");
    expect(Array.from(slides, (slide) => slide.getAttribute("aria-label"))).toEqual(["Image 1 sur 3", "Image 2 sur 3", "Image 3 sur 3"]);
  });

  it("snaps the slides and lets the next one peek", () => {
    const { container } = render(<WorkDetail lang="fr" slug="privatis-capital-invest" />);
    const track = carousel(container).querySelector("[data-part='carousel-track']") as HTMLElement;
    expect(track.className).toContain("snap-x");
    expect(track.className).toContain("overflow-x-auto");
    expect(track.firstElementChild?.className).toContain("basis-[85%]");
  });

  it("moves with the buttons, shows the count, and stops at both ends", () => {
    const { container } = render(<WorkDetail lang="fr" slug="privatis-capital-invest" />);
    const view = within(carousel(container));
    const previous = view.getByRole("button", { name: "Image précédente" }) as HTMLButtonElement;
    const next = view.getByRole("button", { name: "Image suivante" }) as HTMLButtonElement;
    expect(view.getByText("1 / 3")).toBeTruthy();
    expect(previous.disabled).toBe(true);
    fireEvent.click(next);
    expect(view.getByText("2 / 3")).toBeTruthy();
    fireEvent.click(next);
    expect(view.getByText("3 / 3")).toBeTruthy();
    expect(next.disabled).toBe(true);
    fireEvent.click(previous);
    expect(view.getByText("2 / 3")).toBeTruthy();
  });

  it("follows the finger: the count changes when the track is scrolled by hand", () => {
    const { container } = render(<WorkDetail lang="fr" slug="privatis-capital-invest" />);
    const track = carousel(container).querySelector("[data-part='carousel-track']") as HTMLElement;
    Object.defineProperty(track, "clientWidth", { value: 300, configurable: true });
    track.scrollLeft = 310;
    act(() => { fireEvent.scroll(track); });
    expect(within(carousel(container)).getByText("2 / 3")).toBeTruthy();
  });

  it("keeps the buttons big enough to touch", () => {
    const { container } = render(<WorkDetail lang="fr" slug="privatis-capital-invest" />);
    const button = within(carousel(container)).getByRole("button", { name: "Image suivante" });
    expect(button.className).toContain("size-11");
  });

  it("works in English", () => {
    at("/en/work/privatis-capital-invest");
    render(<WorkDetail lang="en" slug="privatis-capital-invest" />);
    expect(screen.getByRole("button", { name: "Next picture" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Previous picture" })).toBeTruthy();
  });
});
