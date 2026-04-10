"use client";

import { useState, useEffect } from "react";

interface VetReview {
  author: string;
  rating: number;
  text: string;
  time: string;
}

export interface VetDetail {
  id: string;
  name: string;
  address: string;
  phone?: string;
  website?: string;
  rating?: number;
  totalRatings?: number;
  location: { lat: number; lng: number };
  openNow?: boolean;
  hours: string[];
  photos: string[];
  reviews: VetReview[];
  businessStatus?: string;
}

export function useVetDetail(placeId: string | null) {
  const [detail, setDetail] = useState<VetDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!placeId) {
      setDetail(null);
      return;
    }

    let cancelled = false;

    async function fetchDetail() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(`/api/vets/${placeId}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to fetch details");
        }

        if (!cancelled) {
          setDetail(data.detail);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Unknown error");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchDetail();

    return () => {
      cancelled = true;
    };
  }, [placeId]);

  return { detail, loading, error };
}
