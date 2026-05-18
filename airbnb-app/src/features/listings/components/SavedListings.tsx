import { Transition } from '@headlessui/react';
import { FiX, FiHeart } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import numeral from 'numeral';
import { useStore } from '../../../store/StoreContext';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export function SavedListings({ isOpen, onClose }: Props) {
  const { state } = useStore();
  const savedListings = state.listings.filter((l) => state.saved.includes(l.id));

  return (
    <>
      {/* Backdrop */}
      <Transition
        show={isOpen}
        enter="transition-opacity duration-200"
        enterFrom="opacity-0"
        enterTo="opacity-100"
        leave="transition-opacity duration-150"
        leaveFrom="opacity-100"
        leaveTo="opacity-0"
      >
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          onClick={onClose}
        />
      </Transition>

      {/* Panel */}
      <Transition
        show={isOpen}
        enter="transition-transform duration-300 ease-out"
        enterFrom="translate-x-full"
        enterTo="translate-x-0"
        leave="transition-transform duration-200 ease-in"
        leaveFrom="translate-x-0"
        leaveTo="translate-x-full"
      >
        <div className="fixed top-0 right-0 h-full w-full max-w-sm bg-white dark:bg-dark-surface shadow-2xl z-50 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-[#e8e8e8] dark:border-dark-border">
            <div className="flex items-center gap-2">
              <FaHeart className="text-brand text-lg" />
              <h2 className="font-bold text-lg text-[#111111] dark:text-[#e8e8ea]">
                Saved Listings
              </h2>
              <span className="bg-brand text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {savedListings.length}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-[#f5f5f5] dark:hover:bg-dark-alt text-[#555555] dark:text-[#b0b0ba] transition-colors"
              aria-label="Close panel"
            >
              <FiX className="text-lg" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {savedListings.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center gap-3">
                <FiHeart className="text-5xl text-[#e8e8e8] dark:text-dark-border" />
                <p className="text-[#555555] dark:text-[#b0b0ba] font-medium">
                  No saved listings yet
                </p>
                <p className="text-sm text-[#888888] dark:text-[#6b6b7a]">
                  Tap the heart on any listing to save it here
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {savedListings.map((listing) => (
                  <Link
                    key={listing.id}
                    to={`/listings/${listing.id}`}
                    onClick={onClose}
                    className="flex gap-3 p-3 rounded-xl hover:bg-[#f5f5f5] dark:hover:bg-dark-alt transition-colors no-underline group"
                  >
                    <img
                      src={listing.img}
                      alt={listing.title}
                      className="w-20 h-16 object-cover rounded-lg shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-[#111111] dark:text-[#e8e8ea] truncate">
                        {listing.title}
                      </p>
                      <p className="text-xs text-[#555555] dark:text-[#b0b0ba] truncate mt-0.5">
                        {listing.location}
                      </p>
                      <p className="text-sm font-bold text-[#111111] dark:text-[#e8e8ea] mt-1">
                        {numeral(listing.price).format('$0,0')}
                        <span className="text-xs font-normal text-[#888888] dark:text-[#6b6b7a]">
                          {' '}/ night
                        </span>
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </Transition>
    </>
  );
}
