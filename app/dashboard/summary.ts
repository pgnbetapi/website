import "server-only";
import type { MemberSummary } from "./model";

// Missing data must remain distinct from a reported zero.
export function getPreviewSummary(): MemberSummary {
  return {
    name: null,
    tier: null,
    balance: null,
    points: ["Professional", "Philanthropy", "Social", "DEIB"].map(
      (category) => ({
        category,
        earned: null,
        required: null,
      }),
    ),
  };
}
