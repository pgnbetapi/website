import type { CommitteeGroup } from "./types";

/** Value of the "All committees" option. */
export const ALL_COMMITTEES = "";

/** Lowercase and strip accents so "goksu" finds "Göksu". */
function fold(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

/**
 * Filters by member name (substring, ignoring case and accents) and/or by
 * exactly one committee. While searching, committees and groups with no
 * matches are dropped. With only a committee selected, it is kept even if it
 * has no members.
 */
export function filterGroups(
  groups: CommitteeGroup[],
  query: string,
  committeeName: string,
): CommitteeGroup[] {
  const needle = fold(query.trim());

  return groups
    .map((group) => ({
      ...group,
      committees: group.committees
        .filter((c) => committeeName === ALL_COMMITTEES || c.name === committeeName)
        .map((c) => ({
          ...c,
          members: needle
            ? c.members.filter((m) => fold(m.name).includes(needle))
            : c.members,
        }))
        .filter((c) => !needle || c.members.length > 0),
    }))
    .filter((group) => group.committees.length > 0);
}

export function countMembers(groups: CommitteeGroup[]): number {
  return groups.reduce(
    (total, group) =>
      total + group.committees.reduce((n, c) => n + c.members.length, 0),
    0,
  );
}
