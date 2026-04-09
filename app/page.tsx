export default function Home() {
  return (
    <main className="min-h-screen bg-surface flex items-center justify-center">
      <div className="bg-surface-elevated rounded-xl shadow-lg p-8 text-center">
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
          Fetch Vet Finder
        </h1>
        <p className="text-[var(--color-text-secondary)] mt-2">
          Find nearby vets for your pet 🐾
        </p>
        <button className="mt-4 bg-primary text-white px-6 py-2 rounded-full hover:bg-primary-hover transition-colors">
          Find Vets Near Me
        </button>
      </div>
    </main>
  );
}
