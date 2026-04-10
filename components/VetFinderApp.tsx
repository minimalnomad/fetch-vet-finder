"use client";

import { useState } from "react";
import { useGeolocation } from "@/hooks/useGeolocation";
import { useVetSearch } from "@/hooks/useVetSearch";
import { VetClinic } from "@/types/vet";
import MapView from "@/components/map/MapView";
import VetList from "@/components/vet-list/VetList";
import SplitLayout from "@/components/layout/SplitLayout";

export default function VetFinderApp() {
  const { lat, lng, loading: geoLoading } = useGeolocation();
  const { vets, loading: vetsLoading, error, refetch } = useVetSearch(lat, lng);
  const [selectedVet, setSelectedVet] = useState<VetClinic | null>(null);

  const loading = geoLoading || vetsLoading;

  return (
    <SplitLayout
      list={
        <VetList
          vets={vets}
          loading={loading}
          error={error}
          selectedVetId={selectedVet?.id ?? null}
          onSelectVet={setSelectedVet}
          onRetry={refetch}
        />
      }
      map={
        <MapView
          center={{ lat, lng }}
          zoom={13}
          vets={vets}
          selectedVetId={selectedVet?.id ?? null}
          onSelectVet={setSelectedVet}
        />
      }
    />
  );
}
