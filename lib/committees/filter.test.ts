import { test } from "node:test";
import assert from "node:assert/strict";
import { ALL_COMMITTEES, countMembers, filterGroups } from "./filter.ts";
import type { CommitteeGroup } from "./types.ts";

// Fictional data only.
const member = (name: string) => ({
  name,
  role: null,
  year: "Junior",
  major: "Finance",
  googleAccount: "a",
  netId: "n",
  phone: "",
  pledgeClass: "",
});

const groups: CommitteeGroup[] = [
  {
    name: "Leadership",
    committees: [{ name: "Executive Board", members: [member("Ada Lovelace")] }],
  },
  {
    name: "External Committees",
    committees: [
      { name: "Alumni", members: [member("Grace Hopper"), member("Ada Byron")] },
      { name: "Marketing", members: [] },
    ],
  },
];

test("no filters returns everything", () => {
  const result = filterGroups(groups, "", ALL_COMMITTEES);
  assert.equal(countMembers(result), 3);
  assert.equal(result[1].committees.length, 2);
});

test("name search is case-insensitive and drops empty committees and groups", () => {
  const result = filterGroups(groups, "  HOPPER ", ALL_COMMITTEES);
  assert.equal(countMembers(result), 1);
  assert.deepEqual(result.map((g) => g.name), ["External Committees"]);
  assert.deepEqual(result[0].committees.map((c) => c.name), ["Alumni"]);
});

test("a name in several committees shows under each", () => {
  const dup = [
    { name: "G", committees: [
      { name: "A", members: [member("Ada Lovelace")] },
      { name: "B", members: [member("Ada Lovelace")] },
    ] },
  ];
  assert.equal(countMembers(filterGroups(dup, "ada", ALL_COMMITTEES)), 2);
});

test("committee filter keeps only that committee", () => {
  const result = filterGroups(groups, "", "Alumni");
  assert.deepEqual(result.map((g) => g.name), ["External Committees"]);
  assert.equal(countMembers(result), 2);
});

test("a selected committee stays visible even with no members", () => {
  const result = filterGroups(groups, "", "Marketing");
  assert.equal(result[0].committees[0].name, "Marketing");
});

test("search and committee combine", () => {
  assert.equal(countMembers(filterGroups(groups, "ada", "Alumni")), 1);
  assert.equal(filterGroups(groups, "ada", "Marketing").length, 0);
});

test("ignores accents", () => {
  const accented = [{ name: "G", committees: [{ name: "A", members: [member("Göksu Kahraman")] }] }];
  assert.equal(countMembers(filterGroups(accented, "goksu", ALL_COMMITTEES)), 1);
});

test("no match returns an empty list", () => {
  assert.deepEqual(filterGroups(groups, "zzz", ALL_COMMITTEES), []);
});
