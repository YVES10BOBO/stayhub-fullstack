import { memo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { format, parseISO } from 'date-fns';
import numeral from 'numeral';
import clsx from 'clsx';
import { FaHeart, FaRegHeart, FaStar } from 'react-icons/fa';
import { MdLocationOn } from 'react-icons/md';
import type { Listing } from '../types';
import styles from './ListingCard.module.css';

interface Props {
  listing: Listing;
  saved: boolean;
  onToggleSave: () => void;
}

function ListingCardInner({ listing, saved, onToggleSave }: Props) {
  const formattedDate = format(parseISO(listing.availableFrom), 'MMM d, yyyy');
  const formattedPrice = numeral(listing.price).format('$0,0');
  const formattedRating = numeral(listing.rating).format('0.00');

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={clsx(
        styles.card,
        'group bg-white dark:bg-dark-surface border border-[#ebebeb] dark:border-dark-border rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover'
      )}
    >
      {/* Image */}
      <div className={styles.imageWrapper}>
        <img
          src={listing.img}
          alt={listing.title}
          className={styles.image}
          loading="lazy"
        />

        {listing.superhost && (
          <span className={styles.superhostBadge}>Superhost</span>
        )}

        <button
          className={styles.heartBtn}
          onClick={(e) => { e.preventDefault(); onToggleSave(); }}
          aria-label={saved ? 'Unsave listing' : 'Save listing'}
        >
          {saved
            ? <FaHeart className={clsx(styles.heartActive, 'text-base')} />
            : <FaRegHeart className={clsx(styles.heartInactive, 'text-base')} />
          }
        </button>
      </div>

      {/* Content */}
      <Link to={`/listings/${listing.id}`} className="block p-4 no-underline">
        {/* Title + Rating */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-[#111111] dark:text-[#e8e8ea] text-[0.9rem] leading-snug line-clamp-1 flex-1">
            {listing.title}
          </h3>
          <div className="flex items-center gap-1 shrink-0 mt-0.5">
            <FaStar className="text-brand text-xs" />
            <span className="text-sm font-semibold text-[#111111] dark:text-[#e8e8ea]">
              {formattedRating}
            </span>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center gap-1 mt-1.5">
          <MdLocationOn className="text-[#aaaaaa] dark:text-[#6b6b7a] text-sm shrink-0" />
          <span className="text-sm text-[#777777] dark:text-[#9090a0] truncate">
            {listing.location}
          </span>
        </div>

        {/* Available from */}
        <p className="text-xs text-[#aaaaaa] dark:text-[#6b6b7a] mt-1">
          Available from {formattedDate}
        </p>

        {/* Divider */}
        <div className="border-t border-[#f0f0f0] dark:border-dark-border mt-3 pt-3 flex items-center justify-between">
          {/* Price */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="font-bold text-[#111111] dark:text-[#e8e8ea] text-sm">
              {formattedPrice}
            </span>
            <span className="text-[#aaaaaa] dark:text-[#6b6b7a] text-xs">/ night</span>
            {listing.price > 300 && (
              <span className={styles.luxuryTag}>Luxury</span>
            )}
          </div>

          {/* Availability pill */}
          <span
            className={clsx(
              'text-xs font-semibold px-2.5 py-1 rounded-full',
              listing.available
                ? 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400'
                : 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400'
            )}
          >
            {listing.available ? 'Available' : 'Booked'}
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export const ListingCard = memo(ListingCardInner);
