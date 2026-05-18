import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import dayjs from 'dayjs';
import numeral from 'numeral';
import clsx from 'clsx';
import { cancelBooking, fetchMyBookings, type Booking } from '../api/bookingsApi';
import { Spinner } from '../../../shared/components/Spinner';

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyBookings()
      .then(setBookings)
      .catch(() => toast.error('Could not load bookings'))
      .finally(() => setLoading(false));
  }, []);

  async function handleCancel(id: string) {
    if (!confirm('Cancel this booking?')) return;
    try {
      await cancelBooking(id);
      setBookings((b) => b.map((x) => (x.id === id ? { ...x, status: 'CANCELLED' as const } : x)));
      toast.success('Booking cancelled');
    } catch {
      toast.error('Could not cancel booking');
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
    <div className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold mb-2">My bookings</h1>
      <p className="text-sm text-[#777777] mb-8">Trips you have reserved on StayHub</p>

      {bookings.length === 0 ? (
        <div className="card-base p-10 text-center">
          <p className="text-[#777777] mb-4">You have no bookings yet.</p>
          <Link to="/listings" className="btn-primary inline-block no-underline">Browse listings</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div key={b.id} className="card-base p-5">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h3 className="font-bold">{b.listing?.title ?? 'Listing'}</h3>
                  <p className="text-sm text-[#777777]">{b.listing?.location}</p>
                  <p className="text-sm mt-2">
                    {dayjs(b.checkIn).format('MMM D, YYYY')} → {dayjs(b.checkOut).format('MMM D, YYYY')}
                  </p>
                  <p className="text-sm text-[#555555]">
                    {b.guests} guests · {numeral(b.total).format('$0,0')} total
                  </p>
                </div>
                <span
                  className={clsx(
                    'text-xs font-bold px-2.5 py-1 rounded-full shrink-0',
                    b.status === 'CONFIRMED' && 'bg-green-100 text-green-700',
                    b.status === 'PENDING' && 'bg-amber-100 text-amber-700',
                    b.status === 'CANCELLED' && 'bg-gray-100 text-gray-600'
                  )}
                >
                  {b.status}
                </span>
              </div>
              {b.status !== 'CANCELLED' && b.listing?.id && (
                <div className="flex gap-2 mt-4">
                  <Link
                    to={`/listings/${b.listing.id}`}
                    className="text-sm text-brand font-semibold hover:underline"
                  >
                    View listing
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleCancel(b.id)}
                    className="text-sm text-red-600 font-semibold hover:underline ml-auto"
                  >
                    Cancel booking
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
