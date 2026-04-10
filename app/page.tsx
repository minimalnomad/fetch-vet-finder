import VetFinderApp from "@/components/VetFinderApp";
import Header from "@/components/layout/Header";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--color-surface)]">
      <Header />
      <VetFinderApp />
    </main>
  );
}
