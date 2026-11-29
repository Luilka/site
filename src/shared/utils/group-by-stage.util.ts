import type { DetailSection, DetailStage, StageKey } from "@/shared/types";

const ORDER: readonly StageKey[] = ["problem", "research", "mission", "design", "deliverables"];

/** Groups the sections by the stage of the process they belong to, in the order of the process. A stage with no section is left out. */
export function groupByStage(sections: readonly DetailSection[]): DetailStage[] {
  const groups = ORDER.map((stage) => ({ stage, sections: sections.filter((section) => section.stage === stage) }));
  return groups.filter((group) => group.sections.length > 0);
}
