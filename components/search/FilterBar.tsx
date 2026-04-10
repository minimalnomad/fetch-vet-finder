"use client";

import { SearchFilters } from "@/types/vet";

interface FilterBarProps {
  filters: SearchFilters;
  onChange: (filters: SearchFilters) => void;
}

interface PillProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

function Pill({ label, active, onClick }: PillProps) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-all duration-150 cursor-pointer whitespace-nowrap ${
        active
          ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]"
          : "bg-[var(--color-surface-elevated)] text-[var(--color-text-secondary)] border-gray-200 hover:border-gray-300"
      }`}
      role="switch"
      aria-checked={active}
    >
      {label}
    </button>
  );
}

const RADIUS_OPTIONS = [
  { label: "5km", value: 5000 },
  { label: "10km", value: 10000 },
  { label: "25km", value: 25000 },
];

const RATING_OPTIONS = [
  { label: "Any rating", value: 0 },
  { label: "3+ stars", value: 3 },
  { label: "4+ stars", value: 4 },
];

export default function FilterBar({ filters, onChange }: FilterBarProps) {
  return (
    <div className="flex flex-col gap-3 px-4 py-3 border-b border-gray-200">
      {/* Radius */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-[var(--color-text-secondary)] w-14 flex-shrink-0">
          Radius
        </span>
        <div className="flex gap-1.5" role="group" aria-label="Search radius">
          {RADIUS_OPTIONS.map((opt) => (
            <Pill
              key={opt.value}
              label={opt.label}
              active={filters.radius === opt.value}
              onClick={() => onChange({ ...filters, radius: opt.value })}
            />
          ))}
        </div>
      </div>

      {/* Rating + Open Now */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs text-[var(--color-text-secondary)] w-14 flex-shrink-0">
          Filter
        </span>
        <div
          className="flex gap-1.5 flex-wrap"
          role="group"
          aria-label="Filters"
        >
          {RATING_OPTIONS.map((opt) => (
            <Pill
              key={opt.value}
              label={opt.label}
              active={filters.minRating === opt.value}
              onClick={() => onChange({ ...filters, minRating: opt.value })}
            />
          ))}
          <Pill
            label="Open now"
            active={filters.openNow}
            onClick={() => onChange({ ...filters, openNow: !filters.openNow })}
          />
        </div>
      </div>
    </div>
  );
}
