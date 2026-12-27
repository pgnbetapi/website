import { redirect } from "next/navigation";
import { CommitteeList } from "@/components/committees/committee-list";
import { Card, CardContent } from "@/components/ui/card";
import { getCommittees } from "@/lib/committees/sheet";
import { createClient } from "@/lib/supabase/server";

function Notice({ children }: { children: React.ReactNode }) {
  return (
    <Card>
      <CardContent className="p-6 text-sm text-muted-foreground">
        {children}
      </CardContent>
    </Card>
  );
}

/**
 * Runs per request (it reads the session cookie), so it lives inside a
 * <Suspense> boundary on the page. The sheet data itself is cached.
 */
export async function CommitteesContent() {
  // The proxy already redirects signed-out visitors; this keeps the data
  // behind a check at the place it is actually read.
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) redirect("/auth/login");

  let groups;
  try {
    groups = await getCommittees();
  } catch (error) {
    // Log only the message: Google errors can carry request details.
    console.error(
      "Committee sheet unavailable:",
      error instanceof Error ? error.message : "unknown error",
    );
    return (
      <Notice>
        The committee list is unavailable right now. Please try again in a few
        minutes.
      </Notice>
    );
  }

  if (groups.length === 0) {
    return <Notice>No committees were found in the sheet.</Notice>;
  }
  return <CommitteeList groups={groups} />;
}
