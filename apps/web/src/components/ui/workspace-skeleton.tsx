import { Skeleton } from "@/components/ui/skeleton";

export function WorkspaceSkeleton({ label }: { label: string }) {
  return (
    <div className="mx-auto max-w-[1500px] space-y-5 p-5 md:p-8" role="status" aria-label={label}>
      <Skeleton className="h-10 w-48" />
      <div className="grid gap-4 sm:grid-cols-3">
        {["first", "second", "third"].map((key) => <Skeleton key={key} className="h-28 rounded-2xl" />)}
      </div>
      <Skeleton className="h-48 rounded-2xl" />
    </div>
  );
}
