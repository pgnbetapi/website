import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Committee } from "@/lib/committees/types";
import { MemberRow } from "./member-row";

export function CommitteeCard({ committee }: { committee: Committee }) {
  const { name, members } = committee;

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle className="text-lg">{name}</CardTitle>
        <Badge variant="secondary">
          {members.length} {members.length === 1 ? "member" : "members"}
        </Badge>
      </CardHeader>
      <CardContent>
        {members.length === 0 ? (
          <p className="text-sm text-muted-foreground">No members listed.</p>
        ) : (
          <ul className="divide-y">
            {members.map((member, index) => (
              // The same person can appear twice in one committee, so the
              // index keeps keys unique.
              <MemberRow key={`${member.netId}-${index}`} member={member} />
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
