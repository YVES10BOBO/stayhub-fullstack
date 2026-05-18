import { useState, useMemo, useCallback } from 'react';
import { FiGrid, FiList, FiRotateCcw } from 'react-icons/fi';
import { GiWaves, GiMountainRoad, GiForestCamp } from 'react-icons/gi';
import { MdLocationCity } from 'react-icons/md';
import clsx from 'clsx';
import { useStore } from '../../../store/StoreContext';
import { SearchBar } from '../components/SearchBar';
import { ListingCard } from '../components/ListingCard';
import { useListings } from '../hooks/useListings';
import { useFavorites } from '../hooks/useFavorites';
import { Spinner } from '../../../shared/components/Spinner';

const CATEGORIES = [
  { key: 'all', label: 'All', icon: FiGrid },
  { key: 'beach', label: 'Beach', icon: GiWaves },
  { key: 'mountain', label: 'Mountain', icon: GiMountainRoad },
  { key: 'city', label: 'City', icon: MdLocationCity },
  { key: 'countryside', label: 'Countryside', icon: GiForestCamp },
] as const;

type CategoryKey = 'all' | 'beach' | 'mountain' | 'city' | 'countryside';
type ViewMode = 'grid' | 'compact';

export default function BrowsePage() {
  const { state, dispatch } = useStore();
  const { toggle, isSaved } = useFavorites();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryKey>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  useListings();

  const filteredListings = useMemo(() => {
    const q = (state.filter || query).toLowerCase();
    return state.listings.filter((l) => {
      const matchQuery =
        !q || l.title.toLowerCase().includes(q) || l.location.toLowerCase().includes(q);
      const matchCategory = category === 'all' || l.category === category;
      return matchQuery && matchCategory;
    });
  }, [state.listings, state.filter, query, category]);

  const handleToggleSave = useCallback(
    (id: string, title: string) => toggle(id, title),
    [toggle]
  );

  const handleReset = useCallback(() => {
    dispatch({ type: 'RESET' });
    setQuery('');
    setCategory('all');
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-[#f7f7f7] dark:bg-dark-bg">
      {/* ── Sticky filter bar ────────────────────────────────────────── */}
      <div className="sticky top-16 z-10 bg-white dark:bg-dark-surface border-b border-[#e8e8e8] dark:border-dark-border shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <div className="flex items-center gap-3 flex-wrap">
            {/* Count */}
            <span className="text-sm font-semibold text-[#111111] dark:text-[#e8e8ea] shrink-0">
              {filteredListings.length} listings
            </span>

            {/* Search */}
            <div className="flex-1 min-w-[180px] max-w-xs">
              <SearchBar value={query} onChange={setQuery} />
            </div>

            {/* Categories */}
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar flex-1">
              {CATEGORIES.map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={() => setCategory(key as CategoryKey)}
                  className={clsx(
                    'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border',
                    category === key
                      ? 'bg-brand text-white border-brand'
                      : 'bg-[#f5f5f5] dark:bg-dark-alt text-[#555555] dark:text-[#b0b0ba] border-transparent hover:border-brand/30 hover:text-brand'
                  )}
                >
                  <Icon className="text-sm" />
                  {label}
                </button>
              ))}
            </div>

            {/* View toggle + reset */}
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={() => setViewMode('grid')}
                className={clsx(
                  'p-1.5 rounded-lg transition-colors',
                  viewMode === 'grid'
                    ? 'bg-brand/10 text-brand'
                    : 'text-[#777777] dark:text-[#9090a0] hover:bg-[#f5f5f5] dark:hover:bg-dark-alt'
                )}
                title="Grid view"
              >
                <FiGrid className="text-base" />
              </button>
              <button
                onClick={() => setViewMode('compact')}
                className={clsx(
                  'p-1.5 rounded-lg transition-colors',
                  viewMode === 'compact'
                    ? 'bg-brand/10 text-brand'
                    : 'text-[#777777] dark:text-[#9090a0] hover:bg-[#f5f5f5] dark:hover:bg-dark-alt'
                )}
                title="Compact view"
              >
                <FiList className="text-base" />
              </button>
              <button
                onClick={handleReset}
                className="p-1.5 rounded-lg text-[#777777] dark:text-[#9090a0] hover:bg-[#f5f5f5] dark:hover:bg-dark-alt transition-colors"
                title="Reset filters"
              >
                <FiRotateCcw className="text-base" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Content ──────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {state.loading ? (
          <div className="flex flex-col items-center justify-center py-32 gap-4">
            <Spinner />
            <p className="text-[#777777] dark:text-[#9090a0] text-sm">Loading listings...</p>
          </div>
        ) : filteredListings.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 gap-4 text-center">
            <span className="text-6xl">🔍</span>
            <h3 className="text-xl font-bold text-[#111111] dark:text-[#e8e8ea]">
              No listings found
            </h3>
            <p className="text-[#777777] dark:text-[#9090a0]">
              Try a different search or category.
            </p>
            <button onClick={handleReset} className="btn-primary mt-2">
              Reset filters
            </button>
          </div>
        ) : (
          <div
            className={clsx(
              viewMode === 'grid'
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'
                : 'grid grid-cols-1 sm:grid-cols-2 gap-4'
            )}
          >
            {filteredListings.map((listing) => (
              <ListingCard
                key={listing.id}
                listing={listing}
                saved={isSaved(listing.id)}
                onToggleSave={() => handleToggleSave(listing.id, listing.title)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
