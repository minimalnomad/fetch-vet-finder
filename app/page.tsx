import VetFinderApp from "@/components/VetFinderApp";

export default function Home() {
  return (
    <main className="min-h-screen bg-surface">
      <header className="bg-surface-elevated border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <span className="text-xl font-bold text-[var(--color-text-primary)]">
            🐾 Fetch Vet Finder
          </span>
        </div>
      </header>
      <VetFinderApp />
    </main>
  );
}
