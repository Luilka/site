import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProductDetail from "@/routes/[lang]/products/[slug].tsx";
import WorkDetail from "@/routes/[lang]/work/[slug].tsx";
import { StageImages } from "@/components/sections.tsx";

const image = (name: string) => ({ src: `/images/gallery/${name}.webp`, width: 390, height: 844 });

describe("stage pictures", () => {
  it("are laid out like the product cards of the home page: three columns", () => {
    const { container } = render(<StageImages images={[image("a"), image("b"), image("c")]} />);
    const grid = container.querySelector("[data-part='stage-images']") as HTMLElement;
    expect(grid.className).toContain("grid-cols-3");
    expect(grid.className).toContain("gap-4");
    expect(grid.className).toContain("max-[1000px]:grid-cols-[1fr_1fr]");
    expect(grid.className).toContain("max-[640px]:grid-cols-[1fr]");
    expect(grid.querySelectorAll("figure")).toHaveLength(3);
  });

  it("give each picture the height of a product card, shorter on a small screen", () => {
    const { container } = render(<StageImages images={[image("a")]} />);
    const figure = container.querySelector("figure") as HTMLElement;
    expect(figure.className).toContain("h-[545px]");
    expect(figure.className).toContain("max-[640px]:h-[460px]");
    expect(figure.className).toContain("rounded-[18px]");
    expect(figure.style.aspectRatio).toBe("");
  });

  it("turn into a slider row on a phone: one line that scrolls and snaps, each picture most of the width", () => {
    const { container } = render(<StageImages images={[image("a"), image("b"), image("c")]} />);
    const grid = container.querySelector("[data-part='stage-images']") as HTMLElement;
    expect(grid.className).toContain("max-[640px]:flex");
    expect(grid.className).toContain("max-[640px]:snap-x");
    expect(grid.className).toContain("max-[640px]:overflow-x-auto");
    const figure = container.querySelector("figure") as HTMLElement;
    expect(figure.className).toContain("max-[640px]:w-[72%]");
    expect(figure.className).toContain("max-[640px]:snap-start");
    expect(figure.className).toContain("max-[640px]:shrink-0");
  });

  it("keep a lone picture the whole width on a phone", () => {
    const { container } = render(<StageImages images={[image("a")]} />);
    expect((container.querySelector("figure") as HTMLElement).className).toContain("max-[640px]:w-full");
  });

  it("have no carousel, no button and no counter", () => {
    const { container } = render(<WorkDetail lang="fr" slug="yano" />);
    expect(container.querySelector("[aria-roledescription]")).toBeNull();
    expect(container.querySelector("[data-part='stage-images'] button")).toBeNull();
  });

  it("show nothing for no picture", () => {
    const { container } = render(<StageImages images={[]} />);
    expect(container.querySelector("[data-part='stage-images']")).toBeNull();
  });

  it("show the screens in the last stage, one picture in the stages before", () => {
    const { container } = render(<WorkDetail lang="fr" slug="privatis-capital-invest" />);
    const stages = container.querySelectorAll("[data-part='stage']");
    expect(Array.from(stages, (stage) => stage.querySelectorAll("[data-part='stage-images'] figure").length)).toEqual([1, 3]);
  });

  it("keeps one picture per stage for a product with four stages and four pictures", () => {
    const { container } = render(<ProductDetail lang="fr" slug="tala" />);
    const stages = container.querySelectorAll("[data-part='stage']");
    expect(Array.from(stages, (stage) => stage.querySelectorAll("[data-part='stage-images'] figure").length)).toEqual([1, 1, 1, 1]);
  });
});
