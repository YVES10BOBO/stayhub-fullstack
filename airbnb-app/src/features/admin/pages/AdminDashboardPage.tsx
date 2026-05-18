import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FiCheck, FiX, FiShield } from 'react-icons/fi';
import numeral from 'numeral';
import {
  approveListing,
  fetchAdminStats,
  fetchPendingListings,
  rejectListing,
  type AdminStats,
  type PendingListing,
} from '../api/adminApi';
import { Spinner } from '../../../shared/components/Spinner';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [pending, setPending] = useState<PendingListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [actingId, setActingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [s, list] = await Promise.all([fetchAdminStats(), fetchPendingListings()]);
      setStats(s);
      setPending(list);
    } catch {
      toast.error('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function handleApprove(id: string) {
    setActingId(id);
    try {
      await approveListing(id);
      toast.success('Listing approved — now visible to guests');
      setPending((p) => p.filter((l) => l.id !== id));
      if (stats) setStats({ ...stats, pending: stats.pending - 1, approved: stats.approved + 1 });
    } catch {
      toast.error('Could not approve listing');
    } finally {
      setActingId(null);
    }
  }

  async function handleReject(id: string) {
    setActingId(id);
    try {
      await rejectListing(id);
      toast.success('Listing rejected');
      setPending((p) => p.filter((l) => l.id !== id));
      if (stats) setStats({ ...stats, pending: stats.pending - 1, rejected: stats.rejected + 1 });
    } catch {
      toast.error('Could not reject listing');
    } finally {
      setActingId(null);
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center min-h-[50vh] items-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-admin/10 flex items-center justify-center">
          <FiShield className="text-admin text-2xl" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-[#111111] dark:text-[#e8e8ea]">Admin dashboard</h1>
          <p className="text-sm text-[#777777]">Approve listings before they appear to guests</p>
        </div>
      </div>

      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-8">
          {[
            ['Pending', stats.pending, 'text-amber-600'],
            ['Approved', stats.approved, 'text-green-600'],
            ['Rejected', stats.rejected, 'text-red-600'],
            ['Users', stats.users, 'text-brand'],
            ['Bookings', stats.bookings, 'text-[#555555]'],
          ].map(([label, value, color]) => (
            <div key={String(label)} className="card-base p-4 text-center">
              <p className={`text-2xl font-bold ${color}`}>{value}</p>
              <p className="text-xs text-[#888888] mt-1">{label}</p>
            </div>
          ))}
        </div>
      )}

      <h2 className="text-lg font-bold mb-4">Listings awaiting approval ({pending.length})</h2>

      {pending.length === 0 ? (
        <div className="card-base p-10 text-center text-[#777777]">
          No pending listings. Host submissions will appear here.
        </div>
      ) : (
        <div className="space-y-4">
          {pending.map((listing) => (
            <div key={listing.id} className="card-base p-5 flex flex-col sm:flex-row gap-4 sm:items-center justify-between">
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-[#111111] dark:text-[#e8e8ea]">{listing.title}</h3>
                <p className="text-sm text-[#777777]">{listing.location} · {listing.type}</p>
                <p className="text-sm text-[#555555] mt-1 line-clamp-2">{listing.description}</p>
                <p className="text-xs text-[#aaaaaa] mt-2">
                  Host: {listing.host.name} ({listing.host.email}) ·{' '}
                  {numeral(listing.pricePerNight).format('$0,0')}/night · {listing.guests} guests
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  disabled={actingId === listing.id}
                  onClick={() => handleApprove(listing.id)}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white text-sm font-semibold disabled:opacity-50"
                >
                  <FiCheck /> Approve
                </button>
                <button
                  type="button"
                  disabled={actingId === listing.id}
                  onClick={() => handleReject(listing.id)}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-red-300 text-red-600 hover:bg-red-50 text-sm font-semibold disabled:opacity-50"
                >
                  <FiX /> Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
