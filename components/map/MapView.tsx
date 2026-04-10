"use client";

import { Map } from "@vis.gl/react-google-maps";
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
