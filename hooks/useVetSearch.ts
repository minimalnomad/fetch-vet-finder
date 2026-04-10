"use client";

import { useState, useEffect, useCallback } from "react";
import { VetClinic, SearchFilters } from "@/types/vet";

const DEFAULT_FILTERS: SearchFilters = {
  radius: 5000,
  minRating: 0,
  openNow: false,
  emergencyOnly: false,
};

interface UseVetSearchResult {
  vets: VetClinic[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useVetSearch(
  lat: number,
  lng: number,
  filters: SearchFilters = DEFAULT_FILTERS,
): UseVetSearchResult {
  const [vets, setVets] = useState<VetClinic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchVets = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams({
        lat: lat.toString(),
        lng: lng.toString(),
        radius: filters.radius.toString(),
      });

      const response = await fetch(`/api/vets?${params}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch vets");
      }

      let results: VetClinic[] = data.vets;

      // Client-side filtering
      if (filters.minRating > 0) {
        results = results.filter(
          (v) => v.rating && v.rating >= filters.minRating,
        );
      }
      if (filters.openNow) {
        results = results.filter((v) => v.openNow);
      }

      setVets(results);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, [lat, lng, filters.radius, filters.minRating, filters.openNow]);

  useEffect(() => {
    fetchVets();
  }, [fetchVets]);

  return { vets, loading, error, refetch: fetchVets };
}
