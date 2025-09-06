export interface Property {
  id: string;
  title: string;
  location: {
    city: string;
    country: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  images: string[];
  price: number;
  rating: number;
  reviewCount: number;
  propertyType: 'apartment' | 'house' | 'villa' | 'cabin' | 'loft' | 'townhouse';
  bedrooms: number;
  bathrooms: number;
  guests: number;
  amenities: string[];
  host: {
    id: string;
    name: string;
    avatar: string;
    isSuperhost: boolean;
    joinedDate: string;
  };
  description: string;
  houseRules: string[];
  cancellationPolicy: 'flexible' | 'moderate' | 'strict';
  instantBook: boolean;
  isNew: boolean;
  isFavorite?: boolean;
}

export interface SearchFilters {
  location: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  priceRange: [number, number];
  propertyTypes: string[];
  amenities: string[];
  instantBook: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  joinedDate: string;
  isHost: boolean;
  verifications: string[];
}