"use client";

import { useState } from "react";

interface SplitLayoutProps {
  map: React.ReactNode;
  list: React.ReactNode;
}

export default function SplitLayout({ map, list }: SplitLayoutProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="flex h-[calc(100vh-57px)] relative">
      {/* Desktop: side panel */}
      <aside className="w-[380px] flex-shrink-0 border-r border-gray-200 bg-[var(--color-surface)] overflow-y-auto hidden md:block">
        {list}
      </aside>

      {/* Map — fills remaining space */}
      <div className="flex-1 relative">
        {map}

        {/* Mobile: toggle button */}
        <button
          onClick={() => setDrawerOpen(!drawerOpen)}
          className="md:hidden absolute bottom-4 left-1/2 -translate-x-1/2 bg-[var(--color-primary)] text-white px-5 py-2.5 rounded-full shadow-lg text-sm font-medium z-30 cursor-pointer active:scale-95 transition-transform"
        >
          {drawerOpen ? "Show Map" : "View Vet List"}
        </button>
      </div>

      {/* Mobile: bottom drawer */}
      <div
        className={`md:hidden fixed inset-x-0 bottom-0 z-40 bg-[var(--color-surface)] rounded-t-2xl shadow-2xl transition-transform duration-300 ease-out ${
          drawerOpen ? "translate-y-0" : "translate-y-full"
        }`}
        style={{ height: "75vh" }}
      >
        {/* Drag handle */}
        <div className="flex justify-center py-3">
          <div className="w-10 h-1 bg-gray-300 rounded-full" />
        </div>

        {/* Scrollable list */}
        <div className="overflow-y-auto h-[calc(75vh-24px)]">{list}</div>
      </div>

      {/* Mobile: backdrop when drawer is open */}
      {drawerOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/20 z-30"
          onClick={() => setDrawerOpen(false)}
        />
      )}
    </div>
  );
}
