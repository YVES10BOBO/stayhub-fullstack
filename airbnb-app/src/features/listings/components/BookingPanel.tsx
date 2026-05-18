import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import clsx from 'clsx';
import { useAuth } from '../../auth/hooks/useAuth';
import { createBooking, toBookingIsoDate } from '../../bookings/api/bookingsApi';
import type { Listing } from '../types';

interface Props {
  listing: Listing;
}

export function BookingPanel({ listing }: Props) {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(String(listing.guests ?? 2));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const canBook =
    listing.listingStatus === 'APPROVED' || listing.listingStatus === undefined;
  const isGuest = user?.role === 'GUEST' || user?.role === 'ADMIN';

  async function handleReserve() {
    setError('');
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    if (!isGuest) {
      setError('Only guests can book stays. Sign in with a guest account.');
      return;
    }
    if (!checkIn || !checkOut) {
      setError('Please select check-in and check-out dates.');
      return;
    }
    const guestNum = Number(guests);
    if (!Number.isInteger(guestNum) || guestNum < 1) {
      setError('Enter a valid number of guests.');
      return;
    }

    setLoading(true);
    try {
      await createBooking({
        listingId: listing.id,
        guests: guestNum,
        checkIn: toBookingIsoDate(checkIn),
        checkOut: toBookingIsoDate(checkOut),
      });
      toast.success('Booking confirmed!');
      navigate('/bookings');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Booking failed.');
    } finally {
      setLoading(false);
    }
  }

  if (listing.listingStatus === 'PENDING') {
    return (
      <p className="text-sm text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 p-3 rounded-xl border border-amber-200 dark:border-amber-800">
        This listing is awaiting admin approval and cannot be booked yet.
      </p>
    );
  }

  if (listing.listingStatus === 'REJECTED') {
    return (
      <p className="text-sm text-red-600 bg-red-50 dark:bg-red-900/20 p-3 rounded-xl">
        This listing was not approved.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {error && (
        <p className="text-xs text-error font-medium" role="alert">{error}</p>
      )}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-xs font-semibold text-[#555555] dark:text-[#b0b0ba]">Check-in</label>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="input-base text-sm mt-1"
            min={new Date().toISOString().slice(0, 10)}
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-[#555555] dark:text-[#b0b0ba]">Check-out</label>
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="input-base text-sm mt-1"
            min={checkIn || new Date().toISOString().slice(0, 10)}
          />
        </div>
      </div>
      <div>
        <label className="text-xs font-semibold text-[#555555] dark:text-[#b0b0ba]">Guests</label>
        <input
          type="number"
          min={1}
          max={listing.guests ?? 20}
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className="input-base text-sm mt-1"
        />
      </div>
      <button
        type="button"
        onClick={handleReserve}
        disabled={loading || !canBook}
        className={clsx(
          'w-full py-3 rounded-xl font-semibold text-sm transition-all',
          canBook ? 'btn-primary disabled:opacity-60' : 'bg-[#f5f5f5] cursor-not-allowed text-[#888888]'
        )}
      >
        {loading ? 'Booking...' : isAuthenticated ? 'Reserve' : 'Sign in to reserve'}
      </button>
      <p className="text-xs text-center text-[#888888]">You won&apos;t be charged yet</p>
    </div>
  );
}
