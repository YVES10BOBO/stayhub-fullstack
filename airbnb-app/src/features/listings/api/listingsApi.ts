import { api } from '../../../lib/api';
import type { Listing } from '../types';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80';

const TYPE_IMAGES: Record<string, string> = {
  APARTMENT: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80',
  HOUSE: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
  VILLA: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80',
  CABIN: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1200&q=80',
};

export interface ApiListingPhoto {
  id: string;
  url: string;
}

export interface ApiListingHost {
  name: string;
  avatar?: string | null;
}

export interface ApiListingSummary {
  id: string;
  title: string;
  location: string;
  pricePerNight: number;
  guests: number;
  type: string;
  rating: number | null;
  amenities: string[];
  status?: 'PENDING' | 'APPROVED' | 'REJECTED';
  createdAt: string;
  host?: ApiListingHost;
}

export interface ApiListingDetail extends ApiListingSummary {
  description: string;
  photos?: ApiListingPhoto[];
  host: ApiListingHost;
}

export interface ListingsResponse {
  data: ApiListingSummary[];
  meta: { page: number; limit: number; total: number; pages: number };
}

function isUsableImageUrl(url: string): boolean {
  return url.startsWith('http') && !url.includes('example.com');
}

function pickImage(type: string, photos?: ApiListingPhoto[]): string {
  const fromPhoto = photos?.find((p) => isUsableImageUrl(p.url))?.url;
  if (fromPhoto) return fromPhoto;
  return TYPE_IMAGES[type] ?? FALLBACK_IMAGE;
}

function mapTypeToCategory(type: string): Listing['category'] {
  const map: Record<string, Listing['category']> = {
    APARTMENT: 'city',
    HOUSE: 'countryside',
    VILLA: 'beach',
    CABIN: 'mountain',
  };
  return map[type] ?? 'city';
}

function collectPhotos(type: string, photos?: ApiListingPhoto[]): string[] {
  const urls = (photos ?? [])
    .map((p) => p.url)
    .filter(isUsableImageUrl);
  if (urls.length > 0) return urls;
  const fallback = TYPE_IMAGES[type] ?? FALLBACK_IMAGE;
  return [fallback, fallback, fallback, fallback, fallback];
}

export function mapApiListingSummary(item: ApiListingSummary): Listing {
  return {
    id: item.id,
    title: item.title,
    location: item.location,
    price: item.pricePerNight,
    rating: item.rating ?? 0,
    superhost: false,
    available: true,
    availableFrom: item.createdAt,
    img: pickImage(item.type),
    photos: [pickImage(item.type)],
    category: mapTypeToCategory(item.type),
    guests: item.guests,
    amenities: item.amenities.map((a) => a.charAt(0).toUpperCase() + a.slice(1)),
    host: item.host?.name,
    hostAvatar: item.host?.avatar ?? undefined,
    listingStatus: item.status,
  };
}

export function mapApiListingDetail(item: ApiListingDetail): Listing {
  const photos = collectPhotos(item.type, item.photos);
  return {
    ...mapApiListingSummary(item),
    img: photos[0],
    photos,
    description: item.description,
    host: item.host.name,
    hostAvatar: item.host.avatar ?? undefined,
  };
}

export async function fetchListings(limit = 50): Promise<Listing[]> {
  const res = await api.get<ListingsResponse>(`/listings?limit=${limit}`);
  return res.data.map(mapApiListingSummary);
}

export async function fetchListingById(id: string): Promise<Listing> {
  const item = await api.get<ApiListingDetail>(`/listings/${id}`);
  return mapApiListingDetail(item);
}
