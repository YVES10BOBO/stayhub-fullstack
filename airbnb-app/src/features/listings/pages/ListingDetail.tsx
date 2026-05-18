import { useParams, useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import numeral from 'numeral';
import { FaStar, FaHeart, FaRegHeart, FaWifi, FaSwimmingPool, FaSnowflake } from 'react-icons/fa';
import { MdLocationOn, MdPeople, MdBed, MdBathtub, MdArrowBack } from 'react-icons/md';
import clsx from 'clsx';
import { useFavorites } from '../hooks/useFavorites';
import { useListing } from '../hooks/useListing';
import { ListingPhotoGallery } from '../components/ListingPhotoGallery';
import { BookingPanel } from '../components/BookingPanel';
import { Spinner } from '../../../shared/components/Spinner';

export default function ListingDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { listing, loading, error } = useListing(id);
  const { toggle, isSaved } = useFavorites();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Spinner />
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center px-6">
        <span className="text-7xl">🏚️</span>
        <h2 className="text-2xl font-bold text-[#111111] dark:text-[#e8e8ea]">
          Listing not found
        </h2>
        <p className="text-[#555555] dark:text-[#b0b0ba]">
          {error ?? 'This listing may have been removed or the URL is incorrect.'}
        </p>
        <button onClick={() => navigate('/listings')} className="btn-primary">
          Back to listings
        </button>
      </div>
    );
  }

  const saved = isSaved(listing.id);
  const formattedDate = dayjs(listing.availableFrom).format('MMMM D, YYYY');
  const photos = listing.photos?.length ? listing.photos : [listing.img];

  const amenityIcons: Record<string, React.ReactNode> = {
    WiFi: <FaWifi />,
    Pool: <FaSwimmingPool />,
    AC: <FaSnowflake />,
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-[#555555] dark:text-[#b0b0ba] hover:text-brand font-medium mb-6 transition-colors group"
      >
        <MdArrowBack className="text-lg group-hover:-translate-x-1 transition-transform" />
        Back
      </button>

      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-[#111111] dark:text-[#e8e8ea] leading-tight">
            {listing.title}
          </h1>
          <div className="flex flex-wrap items-center gap-3 mt-2">
            {listing.rating > 0 && (
              <div className="flex items-center gap-1">
                <FaStar className="text-brand text-sm" />
                <span className="font-semibold text-[#111111] dark:text-[#e8e8ea] text-sm">
                  {numeral(listing.rating).format('0.00')}
                </span>
              </div>
            )}
            <div className="flex items-center gap-1 text-[#555555] dark:text-[#b0b0ba]">
              <MdLocationOn className="text-base" />
              <span className="text-sm">{listing.location}</span>
            </div>
            {listing.superhost && (
              <span className="text-xs font-bold bg-[#111111] dark:bg-[#e8e8ea] text-white dark:text-[#111111] px-2.5 py-1 rounded-full">
                Superhost
              </span>
            )}
          </div>
        </div>

        <button
          onClick={() => toggle(listing.id, listing.title)}
          className={clsx(
            'flex items-center gap-2 px-4 py-2.5 rounded-xl border font-medium text-sm transition-all shrink-0',
            saved
              ? 'bg-brand/10 border-brand text-brand'
              : 'border-[#e8e8e8] dark:border-dark-border text-[#555555] dark:text-[#b0b0ba] hover:border-brand hover:text-brand bg-white dark:bg-dark-surface'
          )}
        >
          {saved ? <FaHeart /> : <FaRegHeart />}
          {saved ? 'Saved' : 'Save'}
        </button>
      </div>

      <ListingPhotoGallery photos={photos} title={listing.title} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex flex-wrap gap-4">
            {listing.guests && (
              <div className="flex items-center gap-2 text-[#555555] dark:text-[#b0b0ba]">
                <MdPeople className="text-brand text-lg" />
                <span className="text-sm font-medium">{listing.guests} guests</span>
              </div>
            )}
            {listing.beds && (
              <div className="flex items-center gap-2 text-[#555555] dark:text-[#b0b0ba]">
                <MdBed className="text-brand text-lg" />
                <span className="text-sm font-medium">
                  {listing.beds} {listing.beds === 1 ? 'bedroom' : 'bedrooms'}
                </span>
              </div>
            )}
            {listing.baths && (
              <div className="flex items-center gap-2 text-[#555555] dark:text-[#b0b0ba]">
                <MdBathtub className="text-brand text-lg" />
                <span className="text-sm font-medium">
                  {listing.baths} {listing.baths === 1 ? 'bath' : 'baths'}
                </span>
              </div>
            )}
          </div>

          {listing.host && (
            <div className="flex items-center gap-3 py-4 border-t border-b border-[#e8e8e8] dark:border-dark-border">
              {listing.hostAvatar ? (
                <img src={listing.hostAvatar} alt="" className="w-10 h-10 rounded-full object-cover" />
              ) : (
                <div className="w-10 h-10 rounded-full bg-brand/20 flex items-center justify-center text-brand font-bold text-sm">
                  {listing.host[0]}
                </div>
              )}
              <div>
                <p className="font-semibold text-sm text-[#111111] dark:text-[#e8e8ea]">
                  Hosted by {listing.host}
                </p>
                {listing.superhost && (
                  <p className="text-xs text-[#888888] dark:text-[#6b6b7a]">Superhost</p>
                )}
              </div>
            </div>
          )}

          {listing.description && (
            <div>
              <h3 className="font-bold text-[#111111] dark:text-[#e8e8ea] mb-2">About this place</h3>
              <p className="text-[#555555] dark:text-[#b0b0ba] text-sm leading-relaxed">
                {listing.description}
              </p>
            </div>
          )}

          {listing.amenities && listing.amenities.length > 0 && (
            <div>
              <h3 className="font-bold text-[#111111] dark:text-[#e8e8ea] mb-3">
                What this place offers
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {listing.amenities.map((a) => (
                  <div
                    key={a}
                    className="flex items-center gap-2 text-sm text-[#555555] dark:text-[#b0b0ba]"
                  >
                    <span className="text-brand">{amenityIcons[a] ?? '✓'}</span>
                    {a}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div>
          <div className="card-base p-6 sticky top-24">
            <div className="text-2xl font-bold text-[#111111] dark:text-[#e8e8ea] mb-1">
              {numeral(listing.price).format('$0,0')}
              <span className="text-base font-normal text-[#888888] dark:text-[#6b6b7a]">
                {' '}/ night
              </span>
            </div>

            {listing.price > 300 && (
              <span className="text-xs font-bold bg-gradient-to-r from-brand to-orange-400 text-white px-3 py-1 rounded-full">
                LUXURY
              </span>
            )}

            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-center justify-between py-2 border-t border-[#e8e8e8] dark:border-dark-border">
                <span className="text-[#555555] dark:text-[#b0b0ba]">Listed</span>
                <span className="font-semibold text-[#111111] dark:text-[#e8e8ea]">
                  {formattedDate}
                </span>
              </div>
              <div className="flex items-center justify-between py-2 border-t border-[#e8e8e8] dark:border-dark-border">
                <span className="text-[#555555] dark:text-[#b0b0ba]">Status</span>
                <span
                  className={clsx(
                    'font-semibold px-2 py-0.5 rounded-full text-xs',
                    listing.available
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                      : 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
                  )}
                >
                  {listing.available ? 'Available' : 'Booked'}
                </span>
              </div>
              <div className="flex items-center justify-between py-2 border-t border-[#e8e8e8] dark:border-dark-border">
                <span className="text-[#555555] dark:text-[#b0b0ba]">Category</span>
                <span className="font-semibold text-[#111111] dark:text-[#e8e8ea] capitalize">
                  {listing.category}
                </span>
              </div>
            </div>

            <div className="mt-6">
              <BookingPanel listing={listing} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
