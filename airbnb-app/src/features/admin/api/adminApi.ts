import { api } from '../../../lib/api';

export interface PendingListing {
  id: string;
  title: string;
  description: string;
  location: string;
  pricePerNight: number;
  guests: number;
  type: string;
  status: string;
  createdAt: string;
  host: { id: string; name: string; email: string };
  photos: { url: string }[];
}

export interface AdminStats {
  pending: number;
  approved: number;
  rejected: number;
  users: number;
  bookings: number;
}

export async function fetchAdminStats(): Promise<AdminStats> {
  return api.get<AdminStats>('/admin/stats');
}

export async function fetchPendingListings(): Promise<PendingListing[]> {
  const res = await api.get<{ data: PendingListing[] }>('/admin/listings/pending');
  return res.data;
}

export async function approveListing(id: string): Promise<void> {
  await api.patch(`/admin/listings/${id}/approve`, {});
}

export async function rejectListing(id: string): Promise<void> {
  await api.patch(`/admin/listings/${id}/reject`, {});
}
