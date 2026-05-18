import { useState, useMemo, useCallback } from 'react';
import { FiGrid, FiHeart, FiRotateCcw } from 'react-icons/fi';
import { GiWaves, GiMountainRoad, GiForestCamp } from 'react-icons/gi';
import { MdLocationCity } from 'react-icons/md';
import clsx from 'clsx';
import { useStore } from '../../../store/StoreContext';
import { SearchBar } from '../components/SearchBar';
import { SavedBadge } from '../components/SavedBadge';
import { SavedListings } from '../components/SavedListings';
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

export default function ListingsPage() {
  const { state, dispatch } = useStore();
  const { toggle, count: savedCount, isSaved } = useFavorites();
  const [query, setQuery] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);
  const [category, setCategory] = useState<CategoryKey>('all');
  const [savedPanelOpen, setSavedPanelOpen] = useState(false);

  useListings();

  const filteredListings = useMemo(() => {
    const q = (state.filter || query).toLowerCase();
    return state.listings.filter((l) => {
      const matchQuery =
        !q || l.title.toLowerCase().includes(q) || l.location.toLowerCase().includes(q);
      const matchSaved = !savedOnly || state.saved.includes(l.id);
      const matchCategory = category === 'all' || l.category === category;
      return matchQuery && matchSaved && matchCategory;
    });
  }, [state.listings, state.filter, query, savedOnly, state.saved, category]);

  const handleToggleSave = useCallback(
    (id: string, title: string) => toggle(id, title),
    [toggle]
  );

  const handleReset = useCallback(() => {
    dispatch({ type: 'RESET' });
    setQuery('');
    setSavedOnly(false);
    setCategory('all');
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-[#f7f7f7] dark:bg-dark-bg">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <div className="bg-white dark:bg-dark-surface border-b border-[#e8e8e8] dark:border-dark-border py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-[#111111] dark:text-[#e8e8ea] mb-2">
            Find your perfect stay
          </h1>
          <p className="text-[#555555] dark:text-[#b0b0ba] mb-6">
            Explore {state.listings.length} unique places around the world
          </p>

          {/* Controls row */}
          <div className="flex flex-wrap items-center gap-3">
            <SearchBar value={query} onChange={setQuery} />

            <div className="flex items-center gap-2">
              <SavedBadge count={savedCount} />

              <button
                onClick={() => setSavedPanelOpen(true)}
                className={clsx(
                  'flex items-center gap-2 px-4 py-2.5 rounded-xl border font-medium text-sm transition-all',
                  savedCount > 0
                    ? 'border-brand text-brand bg-brand/5 hover:bg-brand/10'
                    : 'border-[#e8e8e8] dark:border-dark-border text-[#555555] dark:text-[#b0b0ba] bg-white dark:bg-dark-surface hover:border-[#111111] dark:hover:border-[#e8e8ea]'
                )}
              >
                <FiHeart className={savedCount > 0 ? 'text-brand' : ''} />
                Saved
              </button>

              <button
                onClick={() => setSavedOnly((s) => !s)}
                className={clsx(
                  'flex items-center gap-2 px-4 py-2.5 rounded-xl border font-medium text-sm transition-all',
                  savedOnly
                    ? 'bg-brand text-white border-brand'
                    : 'border-[#e8e8e8] dark:border-dark-border text-[#555555] dark:text-[#b0b0ba] bg-white dark:bg-dark-surface hover:border-brand hover:text-brand'
                )}
              >
                <FiHeart />
                {savedOnly ? 'Saved only' : 'Show saved'}
              </button>

              <button
                onClick={handleReset}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#e8e8e8] dark:border-dark-border text-[#555555] dark:text-[#b0b0ba] bg-white dark:bg-dark-surface hover:border-[#111111] dark:hover:border-[#e8e8ea] font-medium text-sm transition-all"
              >
                <FiRotateCcw className="text-sm" />
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Category pills ─────────────────────────────────────────────── */}
      <div className="bg-white dark:bg-dark-surface border-b border-[#e8e8e8] dark:border-dark-border sticky top-16 z-10">
        <div className="max-w-7xl mx-auto px-6 py-3 flex gap-2 overflow-x-auto no-scrollbar">
          {CATEGORIES.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setCategory(key as CategoryKey)}
              className={clsx(
                'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 border',
                category === key
                  ? 'bg-brand text-white border-brand shadow-sm'
                  : 'bg-[#f5f5f5] dark:bg-dark-alt text-[#555555] dark:text-[#b0b0ba] border-transparent hover:border-brand/40 hover:text-brand'
              )}
            >
              <Icon className="text-base" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Main content ───────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {state.loading ? (
          <div className="flex flex-col items-center justify-center py-32 gap-4">
            <Spinner />
            <p className="text-[#555555] dark:text-[#b0b0ba] text-sm font-medium">
              Finding amazing stays for you...
            </p>
          </div>
        ) : filteredListings.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 gap-4 text-center">
            <span className="text-7xl">🔍</span>
            <h3 className="text-xl font-bold text-[#111111] dark:text-[#e8e8ea]">
              No listings found
            </h3>
            <p className="text-[#555555] dark:text-[#b0b0ba] max-w-md">
              {savedOnly
                ? "You haven't saved any listings yet. Heart a listing to save it!"
                : 'Try a different search or category filter.'}
            </p>
            <button onClick={handleReset} className="btn-primary mt-2">
              Clear all filters
            </button>
          </div>
        ) : (
          <>
            <p className="text-sm text-[#555555] dark:text-[#b0b0ba] mb-6 font-medium">
              {filteredListings.length}{' '}
              {filteredListings.length === 1 ? 'listing' : 'listings'} found
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredListings.map((listing) => (
                <ListingCard
                  key={listing.id}
                  listing={listing}
                  saved={isSaved(listing.id)}
                  onToggleSave={() => handleToggleSave(listing.id, listing.title)}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Saved panel */}
      <SavedListings isOpen={savedPanelOpen} onClose={() => setSavedPanelOpen(false)} />
    </div>
  );
}
