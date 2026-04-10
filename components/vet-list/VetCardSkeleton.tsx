import Skeleton from "@/components/ui/Skeleton";

export default function VetCardSkeleton() {
  return (
    <div className="p-4 rounded-xl bg-[var(--color-surface-elevated)] border border-gray-200">
      <div className="flex items-start justify-between mb-2">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-5 w-12 rounded-full" />
      </div>
      <Skeleton className="h-3 w-56 mb-2" />
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-3 w-12" />
      </div>
    </div>
  );
}
