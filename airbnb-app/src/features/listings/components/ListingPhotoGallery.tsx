import { useState } from 'react';
import { FiGrid, FiX } from 'react-icons/fi';
import clsx from 'clsx';

interface Props {
  photos: string[];
  title: string;
}

export function ListingPhotoGallery({ photos, title }: Props) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const display = photos.length >= 5 ? photos.slice(0, 5) : [...photos, ...Array(5 - photos.length).fill(photos[0])].slice(0, 5);
  const [main, ...thumbs] = display;

  return (
    <>
      <div className="hidden sm:grid grid-cols-4 grid-rows-2 gap-2 h-[min(56vh,480px)] rounded-2xl overflow-hidden mb-8">
        <button
          type="button"
          onClick={() => { setActiveIndex(0); setLightboxOpen(true); }}
          className="col-span-2 row-span-2 relative overflow-hidden group"
        >
          <img src={main} alt={title} className="w-full h-full object-cover group-hover:brightness-95 transition-all" />
        </button>
        {thumbs.map((src, i) => (
          <button
            key={i}
            type="button"
            onClick={() => { setActiveIndex(i + 1); setLightboxOpen(true); }}
            className={clsx('relative overflow-hidden group', i === 3 && 'relative')}
          >
            <img src={src} alt={`${title} ${i + 2}`} className="w-full h-full object-cover group-hover:brightness-95 transition-all" />
            {i === 3 && (
              <span className="absolute bottom-4 right-4 flex items-center gap-2 bg-white dark:bg-dark-surface text-[#111111] dark:text-[#e8e8ea] text-sm font-semibold px-4 py-2.5 rounded-lg border border-[#dddddd] dark:border-dark-border shadow-md hover:scale-[1.02] transition-transform">
                <FiGrid className="text-base" />
                Show all photos
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Mobile: single hero */}
      <button
        type="button"
        onClick={() => { setActiveIndex(0); setLightboxOpen(true); }}
        className="sm:hidden rounded-2xl overflow-hidden h-64 w-full mb-6 relative"
      >
        <img src={main} alt={title} className="w-full h-full object-cover" />
        <span className="absolute bottom-4 right-4 flex items-center gap-2 bg-white/95 text-[#111111] text-sm font-semibold px-3 py-2 rounded-lg shadow">
          <FiGrid />
          Show all photos
        </span>
      </button>

      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 flex flex-col" role="dialog" aria-modal="true">
          <div className="flex items-center justify-between p-4 text-white">
            <span className="text-sm font-medium">{activeIndex + 1} / {photos.length}</span>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="p-2 rounded-full hover:bg-white/10 transition-colors"
              aria-label="Close gallery"
            >
              <FiX className="text-2xl" />
            </button>
          </div>
          <div className="flex-1 flex items-center justify-center px-4 pb-4">
            <img
              src={photos[activeIndex] ?? main}
              alt={title}
              className="max-h-full max-w-full object-contain rounded-lg"
            />
          </div>
          <div className="flex gap-2 p-4 overflow-x-auto justify-center">
            {photos.map((src, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveIndex(i)}
                className={clsx(
                  'shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all',
                  i === activeIndex ? 'border-white' : 'border-transparent opacity-60 hover:opacity-100'
                )}
              >
                <img src={src} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
