export interface CommitteeMember {
  name: string;
  /** e.g. "Chair" or "President"; null when the sheet lists none. */
  role: string | null;
  year: string;
  major: string;
  googleAccount: string;
  netId: string;
  phone: string;
  pledgeClass: string;
}

export interface Committee {
  name: string;
  members: CommitteeMember[];
}

/** A section of the sheet, e.g. "External Committees". */
export interface CommitteeGroup {
  name: string;
  committees: Committee[];
}
