"use client";

import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { ALL_COMMITTEES as ALL, filterGroups } from "@/lib/committees/filter";
import type { CommitteeGroup } from "@/lib/committees/types";
import { CommitteeTable } from "./committee-table";

export function CommitteeBrowser({ groups }: { groups: CommitteeGroup[] }) {
  const [query, setQuery] = useState("");
  const [committee, setCommittee] = useState(ALL);

  const visible = useMemo(
    () => filterGroups(groups, query, committee),
    [groups, query, committee],
  );
  const filtering = query.trim() !== "" || committee !== ALL;

  return (
    <div className="browser">
      <div className="toolbar" role="search">
        <label className="search">
          <Search aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name"
            aria-label="Search members by name"
          />
        </label>
        <select
          value={committee}
          onChange={(event) => setCommittee(event.target.value)}
          aria-label="Filter by committee"
        >
          <option value={ALL}>All committees</option>
          {groups.map((group) => (
            <optgroup key={group.name} label={group.name}>
              {group.committees.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        {filtering && (
          <button
            type="button"
            className="clear"
            onClick={() => {
              setQuery("");
              setCommittee(ALL);
            }}
          >
            <X aria-hidden /> Clear
          </button>
        )}
      </div>
      {visible.length === 0 ? (
        <section className="sheet">
          <p className="none">No members match your search.</p>
        </section>
      ) : (
        <CommitteeTable groups={visible} />
      )}
    </div>
  );
}
