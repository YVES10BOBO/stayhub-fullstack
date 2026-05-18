import { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHome, FaStar, FaCheckCircle } from 'react-icons/fa';
import {
  FiSearch, FiArrowRight, FiZap, FiShield, FiHome,
} from 'react-icons/fi';
import { GiWaves, GiMountainRoad, GiForestCamp } from 'react-icons/gi';
import { MdLocationCity } from 'react-icons/md';
import { useStore } from '../store/StoreContext';
import { useListings } from '../features/listings/hooks/useListings';
import { useFavorites } from '../features/listings/hooks/useFavorites';
import { ListingCard } from '../features/listings/components/ListingCard';
import { Spinner } from '../shared/components/Spinner';

const CATEGORIES = [
  {
    key: 'beach', label: 'Beach', icon: GiWaves,
    img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop',
    color: 'from-blue-500 to-cyan-400',
  },
  {
    key: 'mountain', label: 'Mountain', icon: GiMountainRoad,
    img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop',
    color: 'from-emerald-600 to-teal-400',
  },
  {
    key: 'city', label: 'City', icon: MdLocationCity,
    img: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=800&auto=format&fit=crop',
    color: 'from-violet-600 to-purple-400',
  },
  {
    key: 'countryside', label: 'Countryside', icon: GiForestCamp,
    img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop',
    color: 'from-amber-600 to-yellow-400',
  },
] as const;

const WHY_STAYHUB = [
  { icon: FiZap, title: 'Instant Booking', desc: 'Confirm your stay in seconds — no waiting, no back-and-forth.' },
  { icon: FiShield, title: 'Verified Listings', desc: 'Every property is reviewed and verified before going live.' },
  { icon: FaHome, title: 'Unique Stays', desc: 'Handpicked properties you won\'t find anywhere else.' },
  { icon: FiZap, title: 'AI-Powered Search', desc: 'Describe your dream stay and let AI find it for you.' },
];

export default function HomePage() {
  const { state, dispatch } = useStore();
  const { toggle, isSaved } = useFavorites();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  useListings();

  const featured = useMemo(() => state.listings.slice(0, 6), [state.listings]);

  const categoryCounts = useMemo(() => {
    return CATEGORIES.reduce((acc, cat) => {
      acc[cat.key] = state.listings.filter((l) => l.category === cat.key).length;
      return acc;
    }, {} as Record<string, number>);
  }, [state.listings]);

  function handleSearch() {
    if (searchQuery.trim()) {
      dispatch({ type: 'SET_FILTER', payload: searchQuery.trim() });
    }
    navigate('/listings');
  }

  function handleCategoryClick(cat: string) {
    navigate(`/listings?cat=${cat}`);
  }

  return (
    <div className="bg-[#f7f7f7] dark:bg-dark-bg">

      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1920&auto=format&fit=crop')" }}
        />
        {/* Dark + brand overlay */}
        <div className="absolute inset-0 bg-[#0d0805]/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/30" />
        {/* Subtle brand glow at centre */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-brand/8 blur-[120px] pointer-events-none" />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto py-24">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-brand/15 border border-brand/25 text-brand text-sm font-semibold px-4 py-2 rounded-full mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
            {state.listings.length}+ Amazing Stays Available Worldwide
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl font-black text-white leading-[1.05] mb-6"
          >
            Find Your<br />
            <span className="text-brand">Perfect Stay</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-white/60 max-w-2xl mx-auto mb-10"
          >
            Discover unique accommodation worldwide — from beachfront villas to cosy mountain cabins.
          </motion.p>

          {/* Search bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex gap-2 max-w-xl mx-auto bg-white/8 backdrop-blur-md border border-white/12 rounded-2xl p-2 mb-8 shadow-2xl"
          >
            <FiSearch className="ml-3 my-auto text-white/40 text-lg shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Search destinations, locations..."
              className="flex-1 bg-transparent text-white placeholder-white/35 px-3 py-2.5 outline-none text-sm"
            />
            <button
              onClick={handleSearch}
              className="bg-brand hover:bg-brand-dark text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors shrink-0"
            >
              Search
            </button>
          </motion.div>

          {/* Quick categories */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-2"
          >
            {CATEGORIES.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => handleCategoryClick(key)}
                className="flex items-center gap-1.5 text-sm text-white/65 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 px-4 py-2 rounded-full transition-all duration-200"
              >
                <Icon className="text-base" /> {label}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/25 text-xs">
          <span>Scroll to explore</span>
          <div className="w-5 h-8 border border-white/15 rounded-full flex items-start justify-center pt-1.5">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.4 }}
              className="w-1 h-1.5 bg-white/35 rounded-full"
            />
          </div>
        </div>
      </section>

      {/* ── Stats bar ──────────────────────────────────────────────────── */}
      <div className="bg-white dark:bg-dark-surface border-b border-[#e8e8e8] dark:border-dark-border">
        <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: `${state.listings.length}+`, label: 'Unique Listings', icon: FaHome },
            { value: '4', label: 'Destination Types', icon: GiWaves },
            { value: '4.9★', label: 'Average Rating', icon: FaStar },
            { value: 'AI', label: 'Powered Search', icon: FiZap },
          ].map(({ value, label, icon: Icon }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <Icon className="text-brand text-xl mb-1" />
              <span className="text-2xl font-black text-[#111111] dark:text-[#e8e8ea]">{value}</span>
              <span className="text-xs text-[#777777] dark:text-[#9090a0]">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Featured Stays ─────────────────────────────────────────────── */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl font-black text-[#111111] dark:text-[#e8e8ea]">Featured Stays</h2>
              <p className="text-[#777777] dark:text-[#9090a0] mt-1">Hand-picked listings just for you</p>
            </div>
            <Link
              to="/listings"
              className="flex items-center gap-1.5 text-brand font-semibold text-sm hover:underline no-underline"
            >
              View all {state.listings.length} listings <FiArrowRight />
            </Link>
          </div>

          {state.loading ? (
            <div className="flex justify-center py-20"><Spinner /></div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.map((listing) => (
                <ListingCard
                  key={listing.id}
                  listing={listing}
                  saved={isSaved(listing.id)}
                  onToggleSave={() => toggle(listing.id, listing.title)}
                />
              ))}
            </div>
          )}

          <div className="text-center mt-10">
            <Link to="/listings" className="btn-primary inline-flex items-center gap-2">
              Browse all {state.listings.length} listings <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Why StayHub ────────────────────────────────────────────────── */}
      <section className="py-16 px-6 bg-white dark:bg-dark-surface border-y border-[#e8e8e8] dark:border-dark-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-[#111111] dark:text-[#e8e8ea]">Why StayHub?</h2>
            <p className="text-[#777777] dark:text-[#9090a0] mt-2">Everything you need for the perfect trip</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_STAYHUB.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex flex-col items-center text-center p-6 rounded-2xl bg-[#f7f7f7] dark:bg-dark-alt border border-[#ebebeb] dark:border-dark-border hover:border-brand/30 transition-all group">
                <div className="w-12 h-12 bg-brand/10 group-hover:bg-brand/15 rounded-xl flex items-center justify-center mb-4 transition-colors">
                  <Icon className="text-brand text-xl" />
                </div>
                <h3 className="font-bold text-[#111111] dark:text-[#e8e8ea] mb-2">{title}</h3>
                <p className="text-sm text-[#777777] dark:text-[#9090a0] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Explore by Category ────────────────────────────────────────── */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-[#111111] dark:text-[#e8e8ea]">Explore by Category</h2>
            <p className="text-[#777777] dark:text-[#9090a0] mt-2">Find your perfect type of getaway</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CATEGORIES.map(({ key, label, img, icon: Icon }) => (
              <button
                key={key}
                onClick={() => handleCategoryClick(key)}
                className="relative overflow-hidden rounded-2xl aspect-[4/3] group cursor-pointer border-0 p-0"
              >
                <img
                  src={img}
                  alt={label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white text-left">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <Icon className="text-sm" />
                    <span className="font-bold text-base">{label}</span>
                  </div>
                  <span className="text-xs text-white/70">{categoryCounts[key] ?? 0} stays</span>
                </div>
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-white/15 backdrop-blur-sm border border-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Explore →
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Become a Host CTA ──────────────────────────────────────────── */}
      <section className="py-20 px-6 bg-white dark:bg-dark-surface border-t border-[#e8e8e8] dark:border-dark-border">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-[#0d0d10] to-[#1a0805] rounded-3xl p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-brand/10 blur-3xl" />
            <div className="relative z-10">
              <div className="w-14 h-14 bg-brand/20 border border-brand/30 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <FiHome className="text-brand text-2xl" />
              </div>
              <h2 className="text-3xl font-black text-white mb-4">Have a space to share?</h2>
              <p className="text-white/65 text-lg mb-8 max-w-md mx-auto">
                Join thousands of hosts on StayHub and start earning from your property today.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                {[
                  { label: 'Start Hosting', to: '/signup?role=HOST', primary: true },
                  { label: 'Learn More', to: '/about', primary: false },
                ].map(({ label, to, primary }) => (
                  <Link
                    key={label}
                    to={to}
                    className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all no-underline ${
                      primary
                        ? 'bg-brand hover:bg-brand-dark text-white'
                        : 'bg-white/10 hover:bg-white/15 border border-white/20 text-white'
                    }`}
                  >
                    {label} <FiArrowRight />
                  </Link>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-8 text-sm text-white/45">
                {['Free to list', 'Set your own price', 'Instant payouts'].map((f) => (
                  <span key={f} className="flex items-center gap-1.5">
                    <FaCheckCircle className="text-brand/60 text-xs" /> {f}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ───────────────────────────────────────────────── */}
      <section className="py-16 px-6 bg-[#f7f7f7] dark:bg-dark-bg border-t border-[#e8e8e8] dark:border-dark-border">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-10 text-[#111111] dark:text-[#e8e8ea]">
            What our guests say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Sarah M.', role: 'Beach Traveller', stars: 5, text: 'Found our dream beach house in minutes. The booking experience was flawless and the property was exactly as described!' },
              { name: 'James K.', role: 'Mountain Explorer', stars: 5, text: 'Incredible mountain cabin — completely off-grid. StayHub made it so easy to find something truly unique.' },
              { name: 'Priya S.', role: 'City Professional', stars: 5, text: 'Perfect city apartment for my work trip. The host was amazing and the AI search helped me find exactly what I needed.' },
            ].map(({ name, role, stars, text }) => (
              <div key={name} className="bg-white dark:bg-dark-surface rounded-2xl p-6 border border-[#ebebeb] dark:border-dark-border shadow-card">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: stars }).map((_, i) => (
                    <FaStar key={i} className="text-brand text-sm" />
                  ))}
                </div>
                <p className="text-[#555555] dark:text-[#b0b0ba] text-sm leading-relaxed mb-4 italic">"{text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-brand flex items-center justify-center text-white text-sm font-bold shrink-0">
                    {name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#111111] dark:text-[#e8e8ea]">{name}</p>
                    <p className="text-xs text-[#777777] dark:text-[#9090a0]">{role}</p>
                  </div>
                  <FaCheckCircle className="text-brand text-sm ml-auto" title="Verified guest" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
