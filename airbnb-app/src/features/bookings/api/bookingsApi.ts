import { api } from '../../../lib/api';

export interface Booking {
  id: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  total: number;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED';
  createdAt: string;
  listing?: { id: string; title: string; location?: string; pricePerNight?: number };
  user?: { id: string; name: string };
}

export interface BookingsResponse {
  data: Booking[];
  meta: { page: number; limit: number; total: number; pages: number };
}

export interface CreateBookingInput {
  listingId: string;
  guests: number;
  checkIn: string;
  checkOut: string;
}

export function toBookingIsoDate(dateStr: string): string {
  return new Date(`${dateStr}T14:00:00.000Z`).toISOString();
}

export async function fetchMyBookings(): Promise<Booking[]> {
  const res = await api.get<BookingsResponse>('/bookings?limit=50');
  return res.data;
}

export async function createBooking(input: CreateBookingInput): Promise<Booking> {
  return api.post<Booking>('/bookings', input);
}

export async function cancelBooking(id: string): Promise<Booking> {
  return api.delete<Booking>(`/bookings/${id}`);
}
