"use client";

import { useGeolocation } from "@/hooks/useGeolocation";
import MapView from "@/components/map/MapView";

export default function VetFinderApp() {
  const { lat, lng, loading } = useGeolocation();

  return (
    <div className="h-[calc(100vh-65px)]">
      {loading ? (
        <div className="w-full h-full flex items-center justify-center bg-surface">
          <p className="text-[var(--color-text-secondary)] animate-pulse">
            📍 Finding your location...
          </p>
        </div>
      ) : (
        <MapView center={{ lat, lng }} />
      )}
    </div>
  );
}
