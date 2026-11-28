import { describe, expect, it } from "vitest";
import { titleInitial } from "@/shared/utils/title-initial.util.ts";

describe("title initial", () => {
  it("returns the first letter in capitals", () => {
    expect(titleInitial("tala")).toBe("T");
    expect(titleInitial("  Vuga")).toBe("V");
  });

  it("returns nothing for an empty title", () => {
    expect(titleInitial("")).toBe("");
  });
});
