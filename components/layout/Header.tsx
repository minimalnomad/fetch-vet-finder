export default function Header() {
  return (
    <header className="bg-[var(--color-surface-elevated)] border-b border-gray-200">
      {/* Pink accent bar */}
      <div className="h-1 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)]" />
      <div className="px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-[var(--color-text-primary)]">
              FETCH
            </span>
            <span className="text-sm text-[var(--color-text-secondary)]">
              Vet Finder
            </span>
          </div>
          <span className="text-xs text-[var(--color-text-secondary)] hidden sm:block">
            Find trusted vets near you 🐾
          </span>
        </div>
      </div>
    </header>
  );
}
