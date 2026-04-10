import { VetClinic } from "@/types/vet";
import Badge from "@/components/ui/Badge";

interface VetCardProps {
  vet: VetClinic;
  isSelected?: boolean;
  onClick?: () => void;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      <svg
        className="w-4 h-4 text-amber-400 fill-current"
        viewBox="0 0 20 20"
        aria-hidden="true"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
      <span className="text-sm font-medium text-[var(--color-text-primary)]">
        {rating.toFixed(1)}
      </span>
    </div>
  );
}

export default function VetCard({ vet, isSelected, onClick }: VetCardProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-4 rounded-xl transition-all duration-150 cursor-pointer ${
        isSelected
          ? "bg-[var(--color-primary-light)] border-2 border-[var(--color-primary)] shadow-md"
          : "bg-[var(--color-surface-elevated)] border border-gray-200 hover:shadow-md hover:-translate-y-0.5"
      }`}
      aria-pressed={isSelected}
    >
      {/* Name + Badges */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="text-sm font-semibold text-[var(--color-text-primary)] leading-snug">
          {vet.name}
        </h3>
        <div className="flex gap-1 flex-shrink-0">
          {vet.openNow && <Badge variant="success">Open</Badge>}
          {vet.isEmergency && <Badge variant="danger">24hr</Badge>}
          {vet.isFetchPartner && <Badge variant="info">Fetch Partner</Badge>}
        </div>
      </div>

      {/* Address */}
      <p className="text-xs text-[var(--color-text-secondary)] mb-2 line-clamp-1">
        {vet.address}
      </p>

      {/* Rating + Distance */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {vet.rating && <StarRating rating={vet.rating} />}
          {vet.totalRatings && (
            <span className="text-xs text-[var(--color-text-secondary)]">
              ({vet.totalRatings})
            </span>
          )}
        </div>
        {vet.distance && (
          <span className="text-xs text-[var(--color-text-secondary)]">
            {vet.distance < 1000
              ? `${vet.distance}m`
              : `${(vet.distance / 1000).toFixed(1)}km`}
          </span>
        )}
      </div>
      {isSelected && (
        <p className="text-xs text-[var(--color-primary)] mt-2 text-center animate-pulse">
          Tap again for details →
        </p>
      )}
    </button>
  );
}
