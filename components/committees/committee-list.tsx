import type { CommitteeGroup } from "@/lib/committees/types";
import { CommitteeCard } from "./committee-card";

export function CommitteeList({ groups }: { groups: CommitteeGroup[] }) {
  return (
    <div className="space-y-10">
      {groups.map((group) => (
        <section key={group.name} aria-labelledby={`group-${group.name}`}>
          <h2
            id={`group-${group.name}`}
            className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground"
          >
            {group.name}
          </h2>
          <div className="grid items-start gap-4 md:grid-cols-2">
            {group.committees.map((committee) => (
              <CommitteeCard key={committee.name} committee={committee} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
