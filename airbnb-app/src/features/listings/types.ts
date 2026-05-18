export interface Listing {
  id: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  superhost: boolean;
  available: boolean;
  availableFrom: string; // ISO date string
  img: string;
  photos?: string[];
  category: 'beach' | 'mountain' | 'city' | 'countryside';
  description?: string;
  amenities?: string[];
  beds?: number;
  baths?: number;
  guests?: number;
  host?: string;
  hostAvatar?: string;
  listingStatus?: 'PENDING' | 'APPROVED' | 'REJECTED';
}
