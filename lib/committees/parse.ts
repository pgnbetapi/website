import type { Committee, CommitteeGroup, CommitteeMember } from "./types";

// Header text in the sheet -> field on CommitteeMember. Columns are found by
// header text, so reordering columns in the sheet does not break the page.
const COLUMNS = {
  name: "name",
  year: "year",
  major: "major",
  googleAccount: "google account",
  netId: "net id",
  phone: "phone number",
  pledgeClass: "pledge class",
} as const;

type Field = keyof typeof COLUMNS;
type ColumnIndex = Record<Field, number>;

const DEFAULT_GROUP = "Leadership";
const UNASSIGNED = "Unassigned";

/** Sheets omits trailing empty cells and can return non-strings; normalize. */
function clean(value: unknown): string {
  return typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "";
}

function findColumns(rows: unknown[][]): { headerRow: number; col: ColumnIndex } {
  for (let i = 0; i < rows.length; i++) {
    const cells = rows[i].map((cell) => clean(cell).toLowerCase());
    if (!cells.includes(COLUMNS.name)) continue;

    const col = {} as ColumnIndex;
    const missing: string[] = [];
    for (const field of Object.keys(COLUMNS) as Field[]) {
      const index = cells.indexOf(COLUMNS[field]);
      if (index === -1) missing.push(COLUMNS[field]);
      else col[field] = index;
    }
    if (missing.length > 0) {
      throw new Error(
        `Committee sheet header is missing column(s): ${missing.join(", ")}`,
      );
    }
    return { headerRow: i, col };
  }
  throw new Error('Committee sheet header row (starting with "Name") not found');
}

/**
 * "EXTERNAL COMMITTEES" is a group; "Alumni" is a committee. Group headings
 * are ALL CAPS and more than one word, so all-caps committee names such as
 * "W.O.H." or "DEIB" are still treated as committees.
 */
function isGroupHeading(text: string): boolean {
  return /[A-Za-z]/.test(text) && text === text.toUpperCase() && /\s/.test(text);
}

function titleCase(text: string): string {
  return text
    .toLowerCase()
    .replace(/(^|\s)([a-z])/g, (_, space: string, letter: string) => space + letter.toUpperCase());
}

/** "Jane Doe - Chair" -> name "Jane Doe", role "Chair". */
function splitNameAndRole(raw: string): { name: string; role: string | null } {
  const match = raw.match(/^(.+?)\s+[-–—]\s+(.+)$/);
  return match ? { name: match[1], role: match[2] } : { name: raw, role: null };
}

/**
 * Turns the committee sheet's rows into groups -> committees -> members.
 *
 * Layout rules (from the sheet):
 *  - A row with only the Name cell filled is a heading.
 *  - ALL-CAPS multi-word headings start a new group; other headings start a
 *    committee.
 *  - Any other row with a name is a member of the current committee.
 *  - Rows above the header row (titles) are ignored.
 */
export function parseCommitteeSheet(rows: unknown[][]): CommitteeGroup[] {
  const { headerRow, col } = findColumns(rows);

  const groups: CommitteeGroup[] = [];
  let group: CommitteeGroup | null = null;
  let committee: Committee | null = null;

  const startGroup = (name: string) => {
    group = { name, committees: [] };
    groups.push(group);
    committee = null;
  };
  const startCommittee = (name: string) => {
    if (!group) startGroup(DEFAULT_GROUP);
    committee = { name, members: [] };
    group!.committees.push(committee);
  };

  for (const row of rows.slice(headerRow + 1)) {
    const cell = (field: Field) => clean(row[col[field]]);
    const rawName = cell("name");
    if (!rawName) continue;

    const hasOtherData = (Object.keys(COLUMNS) as Field[]).some(
      (field) => field !== "name" && cell(field) !== "",
    );

    if (!hasOtherData) {
      if (isGroupHeading(rawName)) startGroup(titleCase(rawName));
      else startCommittee(rawName);
      continue;
    }

    if (!committee) startCommittee(UNASSIGNED);
    const { name, role } = splitNameAndRole(rawName);
    const member: CommitteeMember = {
      name,
      role,
      year: cell("year"),
      major: cell("major"),
      googleAccount: cell("googleAccount"),
      netId: cell("netId"),
      phone: cell("phone"),
      pledgeClass: cell("pledgeClass"),
    };
    committee!.members.push(member);
  }

  return groups;
}
