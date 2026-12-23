export const tiers = {
  Pledge: "Pledge points, dues, coffee chats and education resources.",
  "Nu-I / Active":
    "Pillar progress, attendance, events, dues and reimbursements.",
  "Committee Chair":
    "Active member tools plus event management and attendance approvals for assigned events.",
  "Executive Board":
    "Chapter management and approvals specific to each office.",
  "Admin / Tech Team":
    "Accounts, roles and semester setup. Financial and recruitment records require separate access.",
};

export interface MemberSummary {
  name: string | null;
  tier: keyof typeof tiers | null;
  balance: number | null;
  points: {
    category: string;
    earned: number | null;
    required: number | null;
  }[];
}
