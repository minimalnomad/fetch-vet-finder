"use client";

import { useVetDetail } from "@/hooks/useVetDetail";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Skeleton from "@/components/ui/Skeleton";

interface VetDetailPanelProps {
  vetId: string | null;
  onClose: () => void;
}

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${
            i < Math.round(rating) ? "text-amber-400" : "text-gray-200"
          } fill-current`}
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-sm text-[var(--color-text-secondary)] ml-1">
        {rating.toFixed(1)}
      </span>
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div className="p-6 space-y-4">
      <Skeleton className="h-6 w-48" />
      <Skeleton className="h-4 w-64" />
      <Skeleton className="h-40 w-full rounded-xl" />
      <Skeleton className="h-4 w-32" />
      <Skeleton className="h-4 w-56" />
      <Skeleton className="h-4 w-40" />
    </div>
  );
}

export default function VetDetailPanel({
  vetId,
  onClose,
}: VetDetailPanelProps) {
  const { detail, loading, error } = useVetDetail(vetId);

  if (!vetId) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/20 z-40 transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-[var(--color-surface-elevated)] shadow-2xl z-50 overflow-y-auto animate-slide-in">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer z-10"
          aria-label="Close panel"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {loading && <DetailSkeleton />}

        {error && (
          <div className="p-6 text-center">
            <p className="text-[var(--color-text-secondary)]">{error}</p>
          </div>
        )}

        {detail && (
          <div className="flex flex-col">
            {/* Photos */}
            {detail.photos.length > 0 && (
              <div className="relative h-48 overflow-hidden">
                <img
                  src={detail.photos[0]}
                  alt={detail.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                {detail.photos.length > 1 && (
                  <span className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
                    +{detail.photos.length - 1} photos
                  </span>
                )}
              </div>
            )}

            {/* Content */}
            <div className="p-6 space-y-5">
              {/* Name + Status */}
              <div>
                <div className="flex items-start gap-2 mb-2">
                  <h2 className="text-xl font-bold text-[var(--color-text-primary)] leading-tight">
                    {detail.name}
                  </h2>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  {detail.openNow !== undefined && (
                    <Badge variant={detail.openNow ? "success" : "danger"}>
                      {detail.openNow ? "Open now" : "Closed"}
                    </Badge>
                  )}
                </div>
                {detail.rating && <StarRow rating={detail.rating} />}
                {detail.totalRatings && (
                  <p className="text-xs text-[var(--color-text-secondary)] mt-1">
                    {detail.totalRatings} reviews
                  </p>
                )}
              </div>

              {/* Address */}
              <div>
                <p className="text-xs font-medium text-[var(--color-text-secondary)] uppercase tracking-wide mb-1">
                  Address
                </p>
                <p className="text-sm text-[var(--color-text-primary)]">
                  {detail.address}
                </p>
              </div>

              {/* Phone */}
              {detail.phone && (
                <div>
                  <p className="text-xs font-medium text-[var(--color-text-secondary)] uppercase tracking-wide mb-1">
                    Phone
                  </p>
                  <a
                    href={`tel:${detail.phone}`}
                    className="text-sm text-[var(--color-primary)] hover:underline"
                  >
                    {detail.phone}
                  </a>
                </div>
              )}

              {/* Website */}
              {detail.website && (
                <div>
                  <p className="text-xs font-medium text-[var(--color-text-secondary)] uppercase tracking-wide mb-1">
                    Website
                  </p>
                  <a
                    href={detail.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--color-primary)] hover:underline break-all"
                  >
                    {detail.website}
                  </a>
                </div>
              )}

              {/* Opening Hours */}
              {detail.hours.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-[var(--color-text-secondary)] uppercase tracking-wide mb-2">
                    Hours
                  </p>
                  <div className="space-y-1">
                    {detail.hours.map((line, i) => (
                      <p
                        key={i}
                        className="text-xs text-[var(--color-text-primary)]"
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {/* Reviews */}
              {detail.reviews.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-[var(--color-text-secondary)] uppercase tracking-wide mb-2">
                    Reviews
                  </p>
                  <div className="space-y-3">
                    {detail.reviews.map((review, i) => (
                      <div
                        key={i}
                        className="bg-[var(--color-surface)] rounded-lg p-3"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-medium text-[var(--color-text-primary)]">
                            {review.author}
                          </span>
                          <span className="text-xs text-[var(--color-text-secondary)]">
                            {review.time}
                          </span>
                        </div>
                        <StarRow rating={review.rating} />
                        <p className="text-xs text-[var(--color-text-secondary)] mt-1 line-clamp-3">
                          {review.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <Button
                  variant="primary"
                  className="flex-1"
                  onClick={() =>
                    window.open(
                      `https://www.google.com/maps/dir/?api=1&destination=${detail.location.lat},${detail.location.lng}`,
                      "_blank",
                    )
                  }
                >
                  Get Directions
                </Button>
                {detail.phone && (
                  <Button
                    variant="secondary"
                    onClick={() => window.open(`tel:${detail.phone}`)}
                  >
                    Call
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
