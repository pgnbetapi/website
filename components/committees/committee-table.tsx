import type { CommitteeGroup, CommitteeMember } from "@/lib/committees/types";

// Same columns, in the same order, as the committee sheet.
const COLUMNS = [
  "Name",
  "Year",
  "Major",
  "Google Account",
  "Net ID",
  "Phone Number",
  "Pledge Class",
] as const;

// Only make a tel: link when the value really looks like a phone number.
const PHONE_PATTERN = /^[\d\s().+-]{7,20}$/;

function MemberRow({ member }: { member: CommitteeMember }) {
  const { name, role, year, major, googleAccount, netId, phone, pledgeClass } =
    member;
  return (
    <tr className="member">
      <td>
        <span className="name">{name}</span>
        {role && <span className="role"> - {role}</span>}
      </td>
      <td>{year}</td>
      <td>{major}</td>
      <td>{googleAccount}</td>
      <td>{netId}</td>
      <td>
        {PHONE_PATTERN.test(phone) ? (
          <a href={`tel:${phone.replace(/[^\d+]/g, "")}`}>{phone}</a>
        ) : (
          phone
        )}
      </td>
      <td>{pledgeClass}</td>
    </tr>
  );
}

export function CommitteeTable({ groups }: { groups: CommitteeGroup[] }) {
  return (
    <section className="sheet">
      <table>
        <thead>
          <tr>
            {COLUMNS.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        {groups.map((group) => (
          <GroupRows key={group.name} group={group} />
        ))}
      </table>
    </section>
  );
}

function GroupRows({ group }: { group: CommitteeGroup }) {
  return (
    <>
      <tbody>
        <tr className="group">
          <th colSpan={COLUMNS.length} scope="colgroup">
            {group.name}
          </th>
        </tr>
      </tbody>
      {group.committees.map((committee) => (
        // One <tbody> per committee: a heading row followed by its members.
        <tbody key={committee.name}>
          <tr className="committee">
            <th colSpan={COLUMNS.length} scope="colgroup">
              {committee.name}
              <span className="count">{committee.members.length}</span>
            </th>
          </tr>
          {committee.members.length === 0 ? (
            <tr className="empty">
              <td colSpan={COLUMNS.length}>No members listed.</td>
            </tr>
          ) : (
            committee.members.map((member, index) => (
              // The same person can appear twice in one committee, so the
              // index keeps keys unique.
              <MemberRow key={`${member.netId}-${index}`} member={member} />
            ))
          )}
        </tbody>
      ))}
    </>
  );
}
