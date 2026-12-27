import { Badge } from "@/components/ui/badge";
import type { CommitteeMember } from "@/lib/committees/types";

// Only make a tel: link when the value really looks like a phone number.
const PHONE_PATTERN = /^[\d\s().+-]{7,20}$/;

export function MemberRow({ member }: { member: CommitteeMember }) {
  const { name, role, year, major, netId, googleAccount, phone, pledgeClass } =
    member;
  const academic = [year, major].filter(Boolean).join(" · ");

  return (
    <li className="space-y-1 py-3 first:pt-0 last:pb-0">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-medium">{name}</p>
        {role && <Badge>{role}</Badge>}
      </div>
      {academic && <p className="text-sm text-muted-foreground">{academic}</p>}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
        {netId && <span>NetID {netId}</span>}
        {googleAccount && <span>{googleAccount}</span>}
        {phone &&
          (PHONE_PATTERN.test(phone) ? (
            <a
              href={`tel:${phone.replace(/[^\d+]/g, "")}`}
              className="underline-offset-4 hover:underline"
            >
              {phone}
            </a>
          ) : (
            <span>{phone}</span>
          ))}
        {pledgeClass && <Badge variant="outline">{pledgeClass}</Badge>}
      </div>
    </li>
  );
}
