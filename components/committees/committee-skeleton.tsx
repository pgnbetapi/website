export function CommitteeSkeleton() {
  return (
    <section
      className="sheet animate-pulse space-y-4 p-5"
      aria-busy="true"
      aria-label="Loading committees"
    >
      {Array.from({ length: 10 }, (_, i) => (
        <div key={i} className="h-4 w-full rounded bg-[#f1efec]" />
      ))}
    </section>
  );
}
