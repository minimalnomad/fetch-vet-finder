"use client";

import { useEffect } from "react";
import { Map, useMap } from "@vis.gl/react-google-maps";
import { VetClinic } from "@/types/vet";
import VetMarker from "./VetMarker";

const SYDNEY_CENTER = { lat: -33.8688, lng: 151.2093 };

interface MapViewProps {
  center?: { lat: number; lng: number };
  zoom?: number;
  vets?: VetClinic[];
  selectedVetId?: string | null;
  onSelectVet?: (vet: VetClinic) => void;
}

export default function MapView({
  center = SYDNEY_CENTER,
  zoom = 13,
  vets = [],
  selectedVetId,
  onSelectVet,
}: MapViewProps) {
  const map = useMap();

  // Pan to selected vet
  useEffect(() => {
    if (!map || !selectedVetId) return;
    const vet = vets.find((v) => v.id === selectedVetId);
    if (vet) {
      map.panTo(vet.location);
      map.setZoom(15);
    }
  }, [map, selectedVetId, vets]);

  // Pan to new center when search location changes
  useEffect(() => {
    if (!map || !center) return;
    map.panTo(center);
    map.setZoom(zoom);
  }, [map, center.lat, center.lng]);

  return (
    <Map
      defaultCenter={center}
      defaultZoom={zoom}
      gestureHandling="greedy"
      disableDefaultUI={false}
      mapId="fetch-vet-finder-map"
      className="w-full h-full"
    >
      {vets.map((vet) => (
        <VetMarker
          key={vet.id}
          vet={vet}
          isSelected={vet.id === selectedVetId}
          onClick={() => onSelectVet?.(vet)}
        />
      ))}
    </Map>
  );
}
