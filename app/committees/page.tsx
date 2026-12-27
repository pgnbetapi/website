import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { CommitteeSkeleton } from "@/components/committees/committee-skeleton";
import { Button } from "@/components/ui/button";
import { CommitteesContent } from "./committees-content";

export const metadata = { title: "Committees | Phi Gamma Nu" };

export default function CommitteesPage() {
  return (
    <main className="mx-auto w-full max-w-5xl space-y-8 p-6">
      <header className="space-y-2">
        <Button asChild variant="ghost" size="sm" className="-ml-3">
          <Link href="/dashboard">
            <ArrowLeft />
            Dashboard
          </Link>
        </Button>
        <h1 className="text-3xl font-bold tracking-tight">Committees</h1>
        <p className="text-muted-foreground">
          Spring 2027 committee rosters for Phi Gamma Nu, Beta Pi Chapter.
        </p>
      </header>
      <Suspense fallback={<CommitteeSkeleton />}>
        <CommitteesContent />
      </Suspense>
    </main>
  );
}
