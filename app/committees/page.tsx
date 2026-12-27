import { Suspense } from "react";
import { CommitteeSkeleton } from "@/components/committees/committee-skeleton";
import { PortalShell } from "@/components/portal/portal-shell";
import "../dashboard/portal.css";
import "./committees.css";
import { CommitteesContent } from "./committees-content";

export const metadata = { title: "Committees | Phi Gamma Nu" };

export default function CommitteesPage() {
  return (
    <PortalShell active="committees" title="Committees">
      <Suspense fallback={<CommitteeSkeleton />}>
        <CommitteesContent />
      </Suspense>
    </PortalShell>
  );
}
