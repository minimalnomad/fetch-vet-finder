"use client";

import { useState, useCallback } from "react";
import { APIProvider } from "@vis.gl/react-google-maps";
import { useGeolocation } from "@/hooks/useGeolocation";
import { useVetSearch } from "@/hooks/useVetSearch";
import { VetClinic, SearchFilters } from "@/types/vet";
import MapView from "@/components/map/MapView";
import VetList from "@/components/vet-list/VetList";
import SplitLayout from "@/components/layout/SplitLayout";
import SearchBar from "@/components/search/SearchBar";
import FilterBar from "@/components/search/FilterBar";
import VetDetailPanel from "@/components/vet-detail/VetDetailPanel";

const DEFAULT_FILTERS: SearchFilters = {
  radius: 5000,
  minRating: 0,
  openNow: false,
  emergencyOnly: false,
};

export default function VetFinderApp() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";
  const { lat, lng, loading: geoLoading } = useGeolocation();

  const [center, setCenter] = useState<{ lat: number; lng: number } | null>(
    null,
  );
  const [filters, setFilters] = useState<SearchFilters>(DEFAULT_FILTERS);
  const [selectedVet, setSelectedVet] = useState<VetClinic | null>(null);
  const [detailVetId, setDetailVetId] = useState<string | null>(null);

  // Use custom center if searched, otherwise geolocation
  const searchLat = center?.lat ?? lat;
  const searchLng = center?.lng ?? lng;

  const handleSelectVet = useCallback(
    (vet: VetClinic) => {
      if (selectedVet?.id === vet.id) {
        setDetailVetId(vet.id);
      } else {
        setSelectedVet(vet);
      }
    },
    [selectedVet],
  );

  const {
    vets,
    loading: vetsLoading,
    error,
    refetch,
  } = useVetSearch(searchLat, searchLng, filters);

  const loading = geoLoading || vetsLoading;

  const handlePlaceSelect = useCallback(
    (location: { lat: number; lng: number }) => {
      setCenter(location);
      setSelectedVet(null);
    },
    [],
  );

  const handleFilterChange = useCallback((newFilters: SearchFilters) => {
    setFilters(newFilters);
    setSelectedVet(null);
  }, []);

  if (!apiKey) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-65px)] bg-[var(--color-surface)]">
        <p className="text-[var(--color-text-secondary)]">
          Google Maps API key not configured
        </p>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey}>
      <SplitLayout
        list={
          <>
            <div className="p-4 pb-0">
              <SearchBar onPlaceSelect={handlePlaceSelect} />
            </div>
            <FilterBar filters={filters} onChange={handleFilterChange} />
            <VetList
              vets={vets}
              loading={loading}
              error={error}
              selectedVetId={selectedVet?.id ?? null}
              onSelectVet={handleSelectVet}
              onRetry={refetch}
            />
          </>
        }
        map={
          <div className="relative w-full h-full">
            {/* Mobile: floating search bar */}
            <div className="md:hidden absolute top-3 left-3 right-3 z-20">
              <SearchBar onPlaceSelect={handlePlaceSelect} />
            </div>
            <MapView
              center={{ lat: searchLat, lng: searchLng }}
              zoom={13}
              radius={filters.radius}
              vets={vets}
              selectedVetId={selectedVet?.id ?? null}
              onSelectVet={handleSelectVet}
            />
          </div>
        }
      />

      <VetDetailPanel
        vetId={detailVetId}
        onClose={() => setDetailVetId(null)}
      />
    </APIProvider>
  );
}
