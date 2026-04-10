"use client";

import { useState, useEffect } from "react";

interface GeolocationState {
  lat: number;
  lng: number;
  loading: boolean;
  error: string | null;
}

const SYDNEY_DEFAULT = { lat: -33.8688, lng: 151.2093 };

export function useGeolocation() {
  const [state, setState] = useState<GeolocationState>({
    ...SYDNEY_DEFAULT,
    loading: true,
    error: null,
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: "Geolocation is not supported",
      }));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setState({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          loading: false,
          error: null,
        });
      },
      (error) => {
        setState((prev) => ({
          ...prev,
          loading: false,
          error: error.message,
        }));
      },
      {
        enableHighAccuracy: false,
        timeout: 5000,
        maximumAge: 600000, // cache for 10 minutes
      },
    );
  }, []);

  return state;
}
