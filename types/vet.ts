export interface VetClinic {
  id: string;
  name: string;
  address: string;
  location: {
    lat: number;
    lng: number;
  };
  rating?: number;
  totalRatings?: number;
  phoneNumber?: string;
  website?: string;
  openNow?: boolean;
  isEmergency?: boolean;
  isFetchPartner?: boolean;
  photos?: string[];
  openingHours?: string[];
  distance?: number; // in meters
}

export interface SearchFilters {
  radius: number; // 5000, 10000, 25000 (meters)
  minRating: number; // 0, 3, 4
  openNow: boolean;
  emergencyOnly: boolean;
}

export interface MapCenter {
  lat: number;
  lng: number;
}
