import { useEffect, useRef } from "react";
import { VetClinic } from "@/types/vet";
import VetCard from "./VetCard";
import VetCardSkeleton from "./VetCardSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Button from "@/components/ui/Button";

interface VetListProps {
  vets: VetClinic[];
  loading: boolean;
  error: string | null;
  selectedVetId: string | null;
  onSelectVet: (vet: VetClinic) => void;
  onRetry?: () => void;
}

export default function VetList({
  vets,
  loading,
  error,
  selectedVetId,
  onSelectVet,
  onRetry,
}: VetListProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  // Scroll to selected card when marker is clicked
  useEffect(() => {
    if (!selectedVetId) return;
    const card = cardRefs.current.get(selectedVetId);
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [selectedVetId]);

  if (loading) {
    return (
      <div className="flex flex-col gap-3 p-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <VetCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <EmptyState
        title="Something went wrong"
        description={error}
        action={
          onRetry && (
            <Button variant="secondary" onClick={onRetry}>
              Try again
            </Button>
          )
        }
      />
    );
  }

  if (vets.length === 0) {
    return (
      <EmptyState
        title="No vets found nearby"
        description="Try expanding your search radius or changing your location"
      />
    );
  }

  return (
    <div ref={listRef} className="flex flex-col gap-3 p-4 overflow-y-auto">
      <p className="text-xs text-[var(--color-text-secondary)] px-1">
        {vets.length} vet{vets.length !== 1 ? "s" : ""} found
      </p>
      {vets.map((vet) => (
        <div
          key={vet.id}
          ref={(el) => {
            if (el) cardRefs.current.set(vet.id, el);
          }}
        >
          <VetCard
            vet={vet}
            isSelected={vet.id === selectedVetId}
            onClick={() => onSelectVet(vet)}
          />
        </div>
      ))}
    </div>
  );
}
