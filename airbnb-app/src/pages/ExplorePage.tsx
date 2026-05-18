import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSend, FiSearch, FiArrowRight } from 'react-icons/fi';
import { BsStars } from 'react-icons/bs';
import { GiWaves, GiMountainRoad, GiForestCamp } from 'react-icons/gi';
import { MdLocationCity } from 'react-icons/md';
import { useStore } from '../store/StoreContext';
import { useListings } from '../features/listings/hooks/useListings';
import { useFavorites } from '../features/listings/hooks/useFavorites';
import { ListingCard } from '../features/listings/components/ListingCard';
import { Spinner } from '../shared/components/Spinner';

const EXAMPLE_PROMPTS = [
  'Cozy beach house for 2 under $200/night',
  'Mountain cabin with fireplace',
  'City apartment near downtown',
  'Luxury villa with pool',
  'Quiet countryside retreat',
  'Superhost only, 5 stars',
];

const TRENDING = [
  { key: 'beach', label: 'Beach', icon: GiWaves, img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600', desc: 'Sun, sand, and sea' },
  { key: 'mountain', label: 'Mountain', icon: GiMountainRoad, img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=600', desc: 'Peaks and fresh air' },
  { key: 'city', label: 'City', icon: MdLocationCity, img: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=600', desc: 'Urban adventures' },
  { key: 'countryside', label: 'Countryside', icon: GiForestCamp, img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=600', desc: 'Peaceful escapes' },
];

export default function ExplorePage() {
  const { state } = useStore();
  const { toggle, isSaved } = useFavorites();
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState('');
  const [loading, setLoading] = useState(false);

  useListings();

  const results = useMemo(() => {
    if (!submitted) return [];
    const q = submitted.toLowerCase();
    return state.listings.filter((l) =>
      l.title.toLowerCase().includes(q) ||
      l.location.toLowerCase().includes(q) ||
      l.category.toLowerCase().includes(q) ||
      (q.includes('superhost') && l.superhost) ||
      (q.includes('luxury') && l.price > 300) ||
      (q.includes('available') && l.available) ||
      (q.includes('beach') && l.category === 'beach') ||
      (q.includes('mountain') && l.category === 'mountain') ||
      (q.includes('city') && l.category === 'city') ||
      (q.includes('countryside') && l.category === 'countryside')
    ).slice(0, 9);
  }, [submitted, state.listings]);

  async function handleSearch() {
    if (!query.trim()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setSubmitted(query.trim());
    setLoading(false);
  }

  function usePrompt(prompt: string) {
    setQuery(prompt);
    setSubmitted('');
  }

  return (
    <div className="min-h-screen bg-[#f7f7f7] dark:bg-dark-bg">

      {/* ── AI Search Hero ─────────────────────────────────────────────── */}
      <section className="relative bg-[#0d0d10] py-20 px-6 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-brand/10 blur-[100px] -translate-y-1/3 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-brand/6 blur-[80px] translate-y-1/3 pointer-events-none" />

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-brand/15 border border-brand/25 text-brand text-sm font-semibold px-4 py-2 rounded-full mb-8">
            <BsStars className="text-base" />
            AI-Powered Search
          </div>

          <h1 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
            Describe Your<br />
            <span className="text-brand">Dream Stay</span>
          </h1>
          <p className="text-white/55 text-lg mb-10">
            Tell us what you're looking for in plain language — our AI finds it.
          </p>

          {/* Big search input */}
          <div className="bg-white/6 backdrop-blur-md border border-white/12 rounded-2xl p-3 mb-6 shadow-2xl">
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSearch(); } }}
              placeholder="e.g. Cozy beachfront house for 4 people, under $300 per night, with a pool..."
              rows={3}
              className="w-full bg-transparent text-white placeholder-white/30 px-3 py-2 outline-none text-sm resize-none leading-relaxed"
            />
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/10">
              <span className="text-xs text-white/30">Press Enter to search or click the button</span>
              <button
                onClick={handleSearch}
                disabled={!query.trim() || loading}
                className="flex items-center gap-2 bg-brand hover:bg-brand-dark disabled:opacity-50 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors"
              >
                {loading ? (
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <FiSend />
                )}
                {loading ? 'Searching...' : 'Search with AI'}
              </button>
            </div>
          </div>

          {/* Example prompts */}
          <div className="flex flex-wrap justify-center gap-2">
            <span className="text-xs text-white/30 self-center mr-1">Try:</span>
            {EXAMPLE_PROMPTS.map((p) => (
              <button
                key={p}
                onClick={() => usePrompt(p)}
                className="text-xs text-white/55 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 px-3 py-1.5 rounded-full transition-all"
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Results ────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {(loading || submitted) && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-7xl mx-auto px-6 py-12"
          >
            {loading ? (
              <div className="flex flex-col items-center py-20 gap-4">
                <div className="relative">
                  <Spinner />
                  <BsStars className="absolute -top-1 -right-1 text-brand text-sm animate-pulse" />
                </div>
                <p className="text-[#777777] dark:text-[#9090a0] text-sm">AI is finding the perfect stays for you...</p>
              </div>
            ) : results.length > 0 ? (
              <>
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex items-center gap-2 bg-brand/10 border border-brand/20 text-brand px-3 py-1.5 rounded-full text-sm font-semibold">
                    <BsStars />
                    {results.length} AI-matched results
                  </div>
                  <p className="text-[#777777] dark:text-[#9090a0] text-sm">
                    for "<span className="text-[#111111] dark:text-[#e8e8ea] font-medium">{submitted}</span>"
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {results.map((listing) => (
                    <ListingCard
                      key={listing.id}
                      listing={listing}
                      saved={isSaved(listing.id)}
                      onToggleSave={() => toggle(listing.id, listing.title)}
                    />
                  ))}
                </div>
                {results.length === 9 && (
                  <div className="text-center mt-8">
                    <Link to="/listings" className="btn-primary inline-flex items-center gap-2">
                      Browse all listings <FiArrowRight />
                    </Link>
                  </div>
                )}
              </>
            ) : (
              <div className="flex flex-col items-center py-20 gap-4 text-center">
                <span className="text-5xl">🤖</span>
                <h3 className="text-xl font-bold text-[#111111] dark:text-[#e8e8ea]">No matches found</h3>
                <p className="text-[#777777] dark:text-[#9090a0] max-w-sm">
                  Try different keywords — be specific about location, type, or amenities.
                </p>
                <button onClick={() => { setSubmitted(''); setQuery(''); }} className="btn-outline text-sm mt-2">
                  Clear search
                </button>
              </div>
            )}
          </motion.section>
        )}
      </AnimatePresence>

      {/* ── Trending Destinations ──────────────────────────────────────── */}
      {!submitted && (
        <section className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-black text-[#111111] dark:text-[#e8e8ea]">Trending Destinations</h2>
              <p className="text-[#777777] dark:text-[#9090a0] text-sm mt-1">Most searched this week</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {TRENDING.map(({ key, label, img, desc, icon: Icon }) => (
              <button
                key={key}
                onClick={() => usePrompt(label + ' stay')}
                className="relative overflow-hidden rounded-2xl aspect-[3/4] group cursor-pointer border-0 p-0 text-left"
              >
                <img src={img} alt={label} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <Icon className="text-xl mb-1 text-brand" />
                  <p className="font-bold text-base">{label}</p>
                  <p className="text-xs text-white/65">{desc}</p>
                </div>
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex items-center gap-1 bg-brand text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                    <FiSearch className="text-[10px]" /> Search
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* ── How AI Search Works ────────────────────────────────────────── */}
      {!submitted && (
        <section className="py-16 px-6 bg-white dark:bg-dark-surface border-t border-[#e8e8e8] dark:border-dark-border">
          <div className="max-w-4xl mx-auto text-center">
            <BsStars className="text-brand text-3xl mx-auto mb-4" />
            <h2 className="text-2xl font-black text-[#111111] dark:text-[#e8e8ea] mb-3">How AI Search Works</h2>
            <p className="text-[#777777] dark:text-[#9090a0] mb-10 max-w-md mx-auto">
              Describe what you want in plain language — no checkboxes, no filters.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              {[
                { step: '1', title: 'Describe naturally', desc: 'Type what you\'re looking for in your own words — location, vibe, budget, anything.' },
                { step: '2', title: 'AI matches', desc: 'Our AI analyses your description and matches it to the most relevant listings.' },
                { step: '3', title: 'Book instantly', desc: 'Review your matches and book the perfect stay in seconds.' },
              ].map(({ step, title, desc }) => (
                <div key={step} className="flex gap-4 p-5 bg-[#f7f7f7] dark:bg-dark-alt rounded-2xl border border-[#ebebeb] dark:border-dark-border">
                  <div className="w-8 h-8 bg-brand text-white rounded-full flex items-center justify-center font-bold text-sm shrink-0 mt-0.5">{step}</div>
                  <div>
                    <p className="font-bold text-[#111111] dark:text-[#e8e8ea] mb-1">{title}</p>
                    <p className="text-sm text-[#777777] dark:text-[#9090a0] leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
