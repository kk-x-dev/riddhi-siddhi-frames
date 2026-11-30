import type { Group, ImageOrientation } from "@/types/group";

export function getGroupOrientation(
  group: Group,
  detectedMap: Record<string, ImageOrientation>
): ImageOrientation {
  return detectedMap[group._id] ?? group.orientation ?? "vertical";
}

/**
 * Arranges groups in a repeating pattern of:
 * 2 vertical images followed by 1 horizontal image,
 * then appends any remaining groups.
 */
export function arrangeGroupsPattern(
  groups: Group[],
  detectedMap: Record<string, ImageOrientation>
): Group[] {
  const verticals: Group[] = [];
  const horizontals: Group[] = [];

  for (const group of groups) {
    if (getGroupOrientation(group, detectedMap) === "horizontal") {
      horizontals.push(group);
    } else {
      verticals.push(group);
    }
  }

  const arranged: Group[] = [];
  let vi = 0;
  let hi = 0;

  while (vi < verticals.length || hi < horizontals.length) {
    if (vi < verticals.length) arranged.push(verticals[vi++]);
    if (vi < verticals.length) arranged.push(verticals[vi++]);
    if (hi < horizontals.length) arranged.push(horizontals[hi++]);
  }

  return arranged;
}
