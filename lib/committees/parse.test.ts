import { test } from "node:test";
import assert from "node:assert/strict";
import { parseCommitteeSheet } from "./parse.ts";

// Fictional data only. Never put real member records in tests.
const HEADER = ["Name", "Year", "Major", "Google Account", "Net ID", "Phone Number", "Pledge Class"];
const person = (name: string) => [name, "Junior", "Finance", "acct", "net1", "555-000-0000", "Fall '25"];

const sheet = [
  ["Spring Committee Sheet"],
  [],
  HEADER,
  [],
  ["Executive Board"],
  person("Ada Lovelace - President"),
  ["Assistant VP of Finance"],
  person("Alan Turing"),
  ["EXTERNAL COMMITTEES"],
  ["Alumni"],
  person("Grace Hopper - Chair"),
  person("Linus Torvalds"),
  ["Philanthropy"],
];

test("groups committees and members", () => {
  const groups = parseCommitteeSheet(sheet);
  assert.deepEqual(groups.map((g) => g.name), ["Leadership", "External Committees"]);
  assert.deepEqual(groups[0].committees.map((c) => c.name), ["Executive Board", "Assistant VP of Finance"]);
  assert.deepEqual(groups[1].committees.map((c) => c.name), ["Alumni", "Philanthropy"]);
  assert.equal(groups[1].committees[0].members.length, 2);
});

test("splits role from name", () => {
  const [leadership] = parseCommitteeSheet(sheet);
  const [ada] = leadership.committees[0].members;
  assert.equal(ada.name, "Ada Lovelace");
  assert.equal(ada.role, "President");
  assert.equal(leadership.committees[1].members[0].role, null);
});

test("keeps committees with no members", () => {
  const groups = parseCommitteeSheet(sheet);
  assert.equal(groups[1].committees[1].members.length, 0);
});

test("finds columns by header text, not position", () => {
  const rows = [
    ["Phone Number", "Name", "Pledge Class", "Year", "Major", "Net ID", "Google Account"],
    ["", "Alumni"],
    ["555-111-2222", "Grace Hopper", "Fall '24", "Senior", "CS", "gh1", "gracie"],
  ];
  const member = parseCommitteeSheet(rows)[0].committees[0].members[0];
  assert.equal(member.name, "Grace Hopper");
  assert.equal(member.phone, "555-111-2222");
  assert.equal(member.netId, "gh1");
});

test("treats all-caps single-word headings as committees, not groups", () => {
  const rows = [HEADER, ["INTERNAL COMMITTEES"], ["W.O.H."], person("Ada Lovelace"), ["DEIB"]];
  const [group] = parseCommitteeSheet(rows);
  assert.equal(group.name, "Internal Committees");
  assert.deepEqual(group.committees.map((c) => c.name), ["W.O.H.", "DEIB"]);
});

test("handles short rows and stray whitespace", () => {
  const rows = [HEADER, ["Alumni"], ["  Grace   Hopper  ", "Senior"]];
  const member = parseCommitteeSheet(rows)[0].committees[0].members[0];
  assert.equal(member.name, "Grace Hopper");
  assert.equal(member.year, "Senior");
  assert.equal(member.phone, "");
});

test("puts members that appear before any heading under Unassigned", () => {
  const [group] = parseCommitteeSheet([HEADER, person("Ada Lovelace")]);
  assert.equal(group.committees[0].name, "Unassigned");
});

test("throws a clear error when a column is missing", () => {
  assert.throws(
    () => parseCommitteeSheet([["Name", "Year"], ["Alumni"]]),
    /missing column\(s\): major, google account/,
  );
});

test("throws when there is no header row", () => {
  assert.throws(() => parseCommitteeSheet([["nothing here"]]), /header row/);
});
