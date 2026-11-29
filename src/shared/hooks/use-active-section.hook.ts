import { useEffect, useState } from "react";
import { observeSections } from "@/shared/utils/observe-sections.util.ts";

/** Follows the section being read among the given ids, the first one until the reader scrolls. */
export function useActiveSection(ids: readonly string[]): string {
  const [active, setActive] = useState(ids[0] ?? "");
  const key = ids.join(",");
  useEffect(() => observeSections(key.split(",").filter(Boolean), setActive), [key]);
  return active;
}
