import { describe, expect, it } from "vitest";
import { groupByStage } from "@/shared/utils/group-by-stage.util.ts";
import type { DetailSection } from "@/shared/types";

const section = (stage: DetailSection["stage"], title: string): DetailSection => ({ stage, title, paragraphs: [] });

describe("group by stage", () => {
  it("follows the order of the process, whatever the order of the sections", () => {
    const groups = groupByStage([section("deliverables", "D"), section("research", "R"), section("problem", "P"), section("design", "C"), section("mission", "M")]);
    expect(Array.from(groups, (group) => group.stage)).toEqual(["problem", "research", "mission", "design", "deliverables"]);
  });

  it("keeps only the stages that have a section, so no tab is empty", () => {
    const groups = groupByStage([section("deliverables", "D"), section("mission", "M")]);
    expect(Array.from(groups, (group) => group.stage)).toEqual(["mission", "deliverables"]);
  });

  it("puts the sections of one stage together, in their order", () => {
    const groups = groupByStage([section("mission", "A"), section("design", "B"), section("mission", "C")]);
    expect(Array.from(groups[0]?.sections ?? [], (item) => item.title)).toEqual(["A", "C"]);
  });

  it("gives nothing for no section", () => {
    expect(groupByStage([])).toEqual([]);
  });
});
