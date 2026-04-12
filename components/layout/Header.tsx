import SearchBar from "@/components/search/SearchBar";

interface HeaderProps {
  onPlaceSelect?: (
    location: { lat: number; lng: number },
    name: string,
  ) => void;
}

export default function Header({ onPlaceSelect }: HeaderProps) {
  return (
    <header className="bg-[var(--color-surface-elevated)] border-b border-gray-200">
      <div className="h-1 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)]" />
      <div className="px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-lg font-bold text-[var(--color-text-primary)]">
              FETCH
            </span>
            <span className="text-sm text-[var(--color-text-secondary)] hidden sm:inline">
              Vet Finder
            </span>
          </div>
          {/* Mobile: search in header */}
          {onPlaceSelect && (
            <div className="flex-1 md:hidden">
              <SearchBar onPlaceSelect={onPlaceSelect} />
            </div>
          )}
          <span className="text-xs text-[var(--color-text-secondary)] hidden md:block">
            Find trusted vets near you 🐾
          </span>
        </div>
      </div>
    </header>
  );
}
