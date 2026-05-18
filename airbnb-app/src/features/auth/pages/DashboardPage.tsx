import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaHeart, FaStar, FaUserTie, FaUser } from 'react-icons/fa';
import {
  FiCalendar, FiArrowRight, FiPlus, FiSettings, FiHome,
  FiUsers, FiBarChart2, FiShield,
} from 'react-icons/fi';
import { MdExplore } from 'react-icons/md';
import { BsStars } from 'react-icons/bs';
import clsx from 'clsx';
import { useAuth } from '../hooks/useAuth';
import { useStore } from '../../../store/StoreContext';
import { ListingCard } from '../../listings/components/ListingCard';
import { useFavorites } from '../../listings/hooks/useFavorites';

// ── Guest Dashboard ─────────────────────────────────────────────────────────

function GuestDashboard() {
  const { user } = useAuth();
  const { state } = useStore();
  const { toggle, isSaved, count: savedCount } = useFavorites();
  const navigate = useNavigate();

  const savedListings = useMemo(
    () => state.listings.filter((l) => state.saved.includes(l.id)).slice(0, 4),
    [state.listings, state.saved]
  );

  const GUEST_STATS = [
    { icon: FaHeart, label: 'Saved Stays', value: savedCount, color: 'text-rose-500 bg-rose-50 dark:bg-rose-900/20' },
    { icon: FiCalendar, label: 'Upcoming Trips', value: 0, color: 'text-blue-500 bg-blue-50 dark:bg-blue-900/20' },
    { icon: FaStar, label: 'Reviews Written', value: 0, color: 'text-amber-500 bg-amber-50 dark:bg-amber-900/20' },
    { icon: FiHome, label: 'Destinations', value: new Set(savedListings.map((l) => l.location.split(',')[1]?.trim() ?? l.location)).size, color: 'text-brand bg-brand/10' },
  ];

  return (
    <div className="min-h-screen bg-[#f7f7f7] dark:bg-dark-bg">
      <div className="bg-gradient-to-r from-[#0d0d10] to-[#1a0805] text-white py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-brand flex items-center justify-center text-white text-2xl font-black">
              {(user?.name?.[0] ?? 'G').toUpperCase()}
            </div>
            <div>
              <p className="text-white/60 text-sm">Welcome back</p>
              <h1 className="text-2xl font-black">{user?.name ?? 'Guest'}</h1>
              <div className="flex items-center gap-1.5 mt-1">
                <FaUser className="text-guest text-xs" />
                <span className="text-xs text-guest font-semibold bg-guest/20 px-2 py-0.5 rounded-full">Guest</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Link to="/listings" className="flex items-center gap-1.5 bg-brand hover:bg-brand-dark text-white font-semibold px-4 py-2 rounded-xl text-sm transition-colors no-underline">
              <MdExplore /> Browse Listings
            </Link>
            <Link to="/explore" className="flex items-center gap-1.5 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold px-4 py-2 rounded-xl text-sm transition-colors no-underline">
              <BsStars /> AI Explore
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10 space-y-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {GUEST_STATS.map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="bg-white dark:bg-dark-surface rounded-2xl p-5 border border-[#ebebeb] dark:border-dark-border shadow-card">
              <div className={clsx('w-10 h-10 rounded-xl flex items-center justify-center mb-3', color)}>
                <Icon className="text-lg" />
              </div>
              <p className="text-2xl font-black text-[#111111] dark:text-[#e8e8ea]">{value}</p>
              <p className="text-sm text-[#777777] dark:text-[#9090a0] mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-black text-[#111111] dark:text-[#e8e8ea]">Your Saved Stays</h2>
              <p className="text-sm text-[#777777] dark:text-[#9090a0] mt-0.5">{savedCount} listings saved</p>
            </div>
            <Link to="/listings" className="flex items-center gap-1 text-sm text-brand font-semibold hover:underline no-underline">
              Browse more <FiArrowRight />
            </Link>
          </div>

          {savedListings.length === 0 ? (
            <div className="bg-white dark:bg-dark-surface rounded-2xl border border-[#ebebeb] dark:border-dark-border p-12 text-center">
              <FaHeart className="text-4xl text-[#e8e8e8] mx-auto mb-4" />
              <h3 className="font-bold text-[#111111] dark:text-[#e8e8ea] mb-2">No saved stays yet</h3>
              <p className="text-sm text-[#777777] dark:text-[#9090a0] mb-6">
                Browse listings and tap ❤️ to save your favourites here.
              </p>
              <Link to="/listings" className="btn-primary inline-flex items-center gap-2">
                <MdExplore /> Browse Listings
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {savedListings.map((listing) => (
                <ListingCard
                  key={listing.id}
                  listing={listing}
                  saved={isSaved(listing.id)}
                  onToggleSave={() => toggle(listing.id, listing.title)}
                />
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="text-xl font-black text-[#111111] dark:text-[#e8e8ea] mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: FiCalendar, title: 'My Bookings', desc: 'View and manage your trips', to: '/bookings', color: 'text-blue-500' },
              { icon: BsStars, title: 'AI Search', desc: 'Describe your perfect stay', to: '/explore', color: 'text-brand' },
              { icon: FiHome, title: 'Become a Host', desc: 'List your space and earn', to: '/become-host', color: 'text-green-600' },
            ].map(({ icon: Icon, title, desc, to, color }) => (
              <button key={title} onClick={() => navigate(to)}
                className="flex items-center gap-4 p-5 bg-white dark:bg-dark-surface rounded-2xl border border-[#ebebeb] dark:border-dark-border hover:border-brand/30 transition-all text-left w-full group">
                <div className={clsx('w-10 h-10 rounded-xl flex items-center justify-center bg-[#f7f7f7] dark:bg-dark-alt group-hover:bg-brand/10 transition-colors', color)}>
                  <Icon className="text-lg" />
                </div>
                <div>
                  <p className="font-semibold text-[#111111] dark:text-[#e8e8ea] text-sm">{title}</p>
                  <p className="text-xs text-[#777777] dark:text-[#9090a0] mt-0.5">{desc}</p>
                </div>
                <FiArrowRight className="ml-auto text-[#cccccc] group-hover:text-brand transition-colors" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Host Dashboard ──────────────────────────────────────────────────────────

function HostDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const HOST_STATS = [
    { icon: FiHome, label: 'My Listings', value: 0, sub: 'Connect API to load', color: 'text-brand bg-brand/10' },
    { icon: FiCalendar, label: 'Active Bookings', value: 0, sub: 'No bookings yet', color: 'text-blue-500 bg-blue-50 dark:bg-blue-900/20' },
    { icon: FiBarChart2, label: 'Total Earnings', value: '$0', sub: 'Lifetime earnings', color: 'text-green-600 bg-green-50 dark:bg-green-900/20' },
    { icon: FaStar, label: 'Avg Rating', value: '—', sub: 'No reviews yet', color: 'text-amber-500 bg-amber-50 dark:bg-amber-900/20' },
  ];

  return (
    <div className="min-h-screen bg-[#f7f7f7] dark:bg-dark-bg">
      <div className="bg-gradient-to-r from-[#052010] to-[#0a1f0a] text-white py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-host flex items-center justify-center text-white text-2xl font-black">
              {(user?.name?.[0] ?? 'H').toUpperCase()}
            </div>
            <div>
              <p className="text-white/60 text-sm">Host Dashboard</p>
              <h1 className="text-2xl font-black">{user?.name ?? 'Host'}</h1>
              <div className="flex items-center gap-1.5 mt-1">
                <FaUserTie className="text-host text-xs" />
                <span className="text-xs text-host font-semibold bg-host/20 px-2 py-0.5 rounded-full">Host</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button onClick={() => navigate('/host/listings/new')}
              className="flex items-center gap-1.5 bg-host hover:bg-green-700 text-white font-semibold px-4 py-2 rounded-xl text-sm transition-colors">
              <FiPlus /> Add Listing
            </button>
            <Link to="/listings" className="flex items-center gap-1.5 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold px-4 py-2 rounded-xl text-sm transition-colors no-underline">
              <MdExplore /> View Platform
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10 space-y-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {HOST_STATS.map(({ icon: Icon, label, value, sub, color }) => (
            <div key={label} className="bg-white dark:bg-dark-surface rounded-2xl p-5 border border-[#ebebeb] dark:border-dark-border shadow-card">
              <div className={clsx('w-10 h-10 rounded-xl flex items-center justify-center mb-3', color)}>
                <Icon className="text-lg" />
              </div>
              <p className="text-2xl font-black text-[#111111] dark:text-[#e8e8ea]">{value}</p>
              <p className="text-sm text-[#777777] dark:text-[#9090a0] mt-0.5">{label}</p>
              <p className="text-xs text-[#aaaaaa] dark:text-[#6b6b7a] mt-1">{sub}</p>
            </div>
          ))}
        </div>

        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-black text-[#111111] dark:text-[#e8e8ea]">My Listings</h2>
            <button onClick={() => navigate('/host/listings/new')}
              className="flex items-center gap-1.5 bg-brand text-white font-semibold px-4 py-2 rounded-xl text-sm hover:bg-brand-dark transition-colors">
              <FiPlus /> New Listing
            </button>
          </div>
          <div className="bg-white dark:bg-dark-surface rounded-2xl border border-[#ebebeb] dark:border-dark-border p-12 text-center">
            <FiHome className="text-4xl text-[#e8e8e8] mx-auto mb-4" />
            <h3 className="font-bold text-[#111111] dark:text-[#e8e8ea] mb-2">No listings yet</h3>
            <p className="text-sm text-[#777777] dark:text-[#9090a0] mb-6 max-w-sm mx-auto">
              Connect the API and your listings will appear here. Or create your first listing now.
            </p>
            <button onClick={() => navigate('/host/listings/new')} className="btn-primary inline-flex items-center gap-2">
              <FiPlus /> Create First Listing
            </button>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-black text-[#111111] dark:text-[#e8e8ea] mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: FiPlus, title: 'Add New Listing', desc: 'List your property', to: '/host/listings/new', color: 'text-brand' },
              { icon: FiCalendar, title: 'View Bookings', desc: 'Manage reservations', to: '/host/bookings', color: 'text-blue-500' },
              { icon: FiSettings, title: 'Host Settings', desc: 'Profile & preferences', to: '/dashboard/settings', color: 'text-[#777777] dark:text-[#9090a0]' },
            ].map(({ icon: Icon, title, desc, to, color }) => (
              <button key={title} onClick={() => navigate(to)}
                className="flex items-center gap-4 p-5 bg-white dark:bg-dark-surface rounded-2xl border border-[#ebebeb] dark:border-dark-border hover:border-brand/30 transition-all text-left w-full group">
                <div className={clsx('w-10 h-10 rounded-xl flex items-center justify-center bg-[#f7f7f7] dark:bg-dark-alt group-hover:bg-brand/10 transition-colors', color)}>
                  <Icon className="text-lg" />
                </div>
                <div>
                  <p className="font-semibold text-[#111111] dark:text-[#e8e8ea] text-sm">{title}</p>
                  <p className="text-xs text-[#777777] dark:text-[#9090a0] mt-0.5">{desc}</p>
                </div>
                <FiArrowRight className="ml-auto text-[#cccccc] group-hover:text-brand transition-colors" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Admin Dashboard ─────────────────────────────────────────────────────────

function AdminDashboard() {
  const { user } = useAuth();
  const { state } = useStore();
  const navigate = useNavigate();

  const ADMIN_STATS = [
    { icon: FiHome, label: 'Total Listings', value: state.listings.length, color: 'text-brand bg-brand/10' },
    { icon: FiUsers, label: 'Total Users', value: 1, color: 'text-blue-500 bg-blue-50 dark:bg-blue-900/20' },
    { icon: FiCalendar, label: 'All Bookings', value: 0, color: 'text-purple-500 bg-purple-50 dark:bg-purple-900/20' },
    { icon: FiShield, label: 'Pending Review', value: 0, color: 'text-amber-500 bg-amber-50 dark:bg-amber-900/20' },
  ];

  return (
    <div className="min-h-screen bg-[#f7f7f7] dark:bg-dark-bg">
      <div className="bg-gradient-to-r from-[#1a0500] to-[#2d0a00] text-white py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-admin flex items-center justify-center text-white text-2xl font-black">
              {(user?.name?.[0] ?? 'A').toUpperCase()}
            </div>
            <div>
              <p className="text-white/60 text-sm">Admin Control Panel</p>
              <h1 className="text-2xl font-black">{user?.name ?? 'Admin'}</h1>
              <div className="flex items-center gap-1.5 mt-1">
                <FiShield className="text-admin text-xs" />
                <span className="text-xs text-admin font-semibold bg-admin/20 px-2 py-0.5 rounded-full">Administrator</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Link to="/admin/moderation" className="flex items-center gap-1.5 bg-admin hover:bg-orange-600 text-white font-semibold px-4 py-2 rounded-xl text-sm transition-colors no-underline">
              <FiShield /> Moderation
            </Link>
            <Link to="/admin" className="flex items-center gap-1.5 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold px-4 py-2 rounded-xl text-sm transition-colors no-underline">
              <FiUsers /> Users
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10 space-y-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {ADMIN_STATS.map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="bg-white dark:bg-dark-surface rounded-2xl p-5 border border-[#ebebeb] dark:border-dark-border shadow-card">
              <div className={clsx('w-10 h-10 rounded-xl flex items-center justify-center mb-3', color)}>
                <Icon className="text-lg" />
              </div>
              <p className="text-2xl font-black text-[#111111] dark:text-[#e8e8ea]">{value}</p>
              <p className="text-sm text-[#777777] dark:text-[#9090a0] mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        <div>
          <h2 className="text-xl font-black text-[#111111] dark:text-[#e8e8ea] mb-4">Admin Tools</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: FiShield, title: 'Moderation Queue', desc: 'Review pending listings', to: '/admin/moderation', badge: '0 pending', color: 'text-amber-500' },
              { icon: FiUsers, title: 'Manage Users', desc: 'View, ban, or promote users', to: '/admin', badge: null, color: 'text-blue-500' },
              { icon: FiCalendar, title: 'All Bookings', desc: 'Platform-wide bookings', to: '/admin', badge: null, color: 'text-purple-500' },
              { icon: FiBarChart2, title: 'Analytics', desc: 'Revenue and usage stats', to: '/admin', badge: null, color: 'text-brand' },
            ].map(({ icon: Icon, title, desc, to, badge, color }) => (
              <button key={title} onClick={() => navigate(to)}
                className="flex flex-col gap-3 p-5 bg-white dark:bg-dark-surface rounded-2xl border border-[#ebebeb] dark:border-dark-border hover:border-brand/30 transition-all text-left w-full group">
                <div className="flex items-start justify-between">
                  <div className={clsx('w-10 h-10 rounded-xl flex items-center justify-center bg-[#f7f7f7] dark:bg-dark-alt group-hover:bg-brand/10 transition-colors', color)}>
                    <Icon className="text-lg" />
                  </div>
                  {badge && <span className="text-xs font-semibold bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 px-2 py-0.5 rounded-full">{badge}</span>}
                </div>
                <div>
                  <p className="font-semibold text-[#111111] dark:text-[#e8e8ea] text-sm">{title}</p>
                  <p className="text-xs text-[#777777] dark:text-[#9090a0] mt-0.5">{desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Entry point — routes by role ────────────────────────────────────────────

export default function DashboardPage() {
  const { user } = useAuth();
  if (user?.role === 'ADMIN') return <AdminDashboard />;
  if (user?.role === 'HOST') return <HostDashboard />;
  return <GuestDashboard />;
}
