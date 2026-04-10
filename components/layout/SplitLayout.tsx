interface SplitLayoutProps {
  map: React.ReactNode;
  list: React.ReactNode;
}

export default function SplitLayout({ map, list }: SplitLayoutProps) {
  return (
    <div className="flex h-[calc(100vh-65px)]">
      {/* Vet List — left panel */}
      <aside className="w-[380px] flex-shrink-0 border-r border-gray-200 bg-[var(--color-surface)] overflow-y-auto hidden md:block">
        {list}
      </aside>

      {/* Map — fills remaining space */}
      <div className="flex-1 relative">{map}</div>
    </div>
  );
}
