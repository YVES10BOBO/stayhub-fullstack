import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  FaHome, FaHeart, FaBars, FaTimes, FaUser,
} from 'react-icons/fa';
import {
  FiSun, FiMoon, FiLogOut, FiCalendar, FiInfo, FiUserPlus, FiPlus,
} from 'react-icons/fi';
import { MdDashboard, MdExplore } from 'react-icons/md';
import { BsGrid3X3Gap } from 'react-icons/bs';
import clsx from 'clsx';
import { useAuth } from '../../features/auth/hooks/useAuth';
import { useStore } from '../../store/StoreContext';
import { useFavorites } from '../../features/listings/hooks/useFavorites';

export function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const { state, dispatch } = useStore();
  const { count: savedCount } = useFavorites();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  function toggleTheme() {
    dispatch({ type: 'SET_THEME', payload: state.theme === 'dark' ? 'light' : 'dark' });
  }

  function handleLogout() {
    logout();
    navigate('/login');
    setMobileOpen(false);
  }

  // Desktop nav: text only, no icons
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    clsx(
      'text-sm font-medium px-3.5 py-2 rounded-xl transition-all duration-200 whitespace-nowrap',
      isActive
        ? 'text-brand bg-brand/10'
        : 'text-[#555555] dark:text-[#b0b0ba] hover:text-[#111111] dark:hover:text-[#e8e8ea] hover:bg-[#f5f5f5] dark:hover:bg-dark-alt'
    );

  // Mobile nav: with icons
  const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    clsx(
      'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all',
      isActive
        ? 'text-brand bg-brand/10'
        : 'text-[#333333] dark:text-[#c0c0cc] hover:bg-[#f5f5f5] dark:hover:bg-dark-alt'
    );

  const roleLabel = user?.role === 'HOST' ? 'Host' : user?.role === 'ADMIN' ? 'Admin' : 'Guest';
  const roleColor = user?.role === 'HOST' ? 'bg-host/10 text-host' : user?.role === 'ADMIN' ? 'bg-admin/10 text-admin' : 'bg-guest/10 text-guest';

  return (
    <nav className="sticky top-0 z-30 bg-white/95 dark:bg-dark-surface/95 backdrop-blur-md border-b border-[#e8e8e8] dark:border-dark-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">

        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2 no-underline shrink-0">
          <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center">
            <FaHome className="text-white text-sm" />
          </div>
          <span className="text-lg font-bold text-[#111111] dark:text-[#e8e8ea] tracking-tight">
            Stay<span className="text-brand">Hub</span>
          </span>
        </NavLink>

        {/* Desktop nav — text only */}
        <div className="hidden md:flex items-center gap-0.5 flex-1 justify-center">
          <NavLink to="/" className={linkClass} end>
            Home
          </NavLink>
          <NavLink to="/listings" className={linkClass}>
            Listings
          </NavLink>
          <NavLink to="/explore" className={linkClass}>
            Explore
          </NavLink>
          {isAuthenticated && (
            <NavLink to="/bookings" className={linkClass}>
              My Bookings
            </NavLink>
          )}
          {isAuthenticated && user?.role === 'ADMIN' && (
            <NavLink to="/admin" className={linkClass}>
              Admin
            </NavLink>
          )}
          {isAuthenticated && user?.role !== 'ADMIN' && (
            <NavLink to="/dashboard" className={linkClass}>
              Dashboard
            </NavLink>
          )}
          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Saved badge */}
          {savedCount > 0 && (
            <div className="hidden sm:flex items-center gap-1 text-xs font-bold bg-brand/10 text-brand px-2.5 py-1.5 rounded-full">
              <FaHeart className="text-[9px]" />
              {savedCount}
            </div>
          )}

          {/* Add Listing — HOST only */}
          {isAuthenticated && (user?.role === 'HOST' || user?.role === 'ADMIN') && (
            <NavLink
              to="/host/listings/new"
              className="hidden md:flex items-center gap-1.5 text-xs font-semibold text-white bg-brand hover:bg-brand-dark px-3 py-2 rounded-xl transition-all no-underline"
            >
              <FiPlus className="text-sm" /> Add Listing
            </NavLink>
          )}

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-[#555555] dark:text-[#b0b0ba] hover:bg-[#f5f5f5] dark:hover:bg-dark-alt transition-colors"
            aria-label="Toggle theme"
          >
            {state.theme === 'dark' ? <FiSun className="text-lg" /> : <FiMoon className="text-lg" />}
          </button>

          {/* Auth — desktop */}
          {isAuthenticated ? (
            <div className="hidden md:flex items-center gap-2">
              <NavLink
                to="/dashboard"
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#f5f5f5] dark:bg-dark-alt hover:bg-[#ebebeb] dark:hover:bg-dark-border transition-colors no-underline"
              >
                <div className="w-7 h-7 rounded-full bg-brand flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {(user?.name?.[0] ?? 'U').toUpperCase()}
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-xs font-semibold text-[#111111] dark:text-[#e8e8ea] max-w-[90px] truncate leading-none">
                    {user?.name}
                  </span>
                  <span className={clsx('text-[10px] font-medium px-1.5 rounded-full mt-0.5', roleColor)}>
                    {roleLabel}
                  </span>
                </div>
              </NavLink>
              <button
                onClick={handleLogout}
                className="p-2 rounded-xl text-[#555555] dark:text-[#b0b0ba] hover:text-error hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                aria-label="Sign out"
                title="Sign out"
              >
                <FiLogOut className="text-lg" />
              </button>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <NavLink
                to="/login"
                className="text-sm font-semibold text-[#555555] dark:text-[#b0b0ba] hover:text-[#111111] dark:hover:text-[#e8e8ea] px-3 py-2 rounded-xl hover:bg-[#f5f5f5] dark:hover:bg-dark-alt transition-all no-underline"
              >
                Sign in
              </NavLink>
              <NavLink
                to="/signup"
                className="flex items-center gap-1.5 text-sm font-semibold text-white bg-brand hover:bg-brand-dark px-4 py-2 rounded-xl transition-all no-underline"
              >
                Sign up
              </NavLink>
            </div>
          )}

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="md:hidden p-2 rounded-xl text-[#555555] dark:text-[#b0b0ba] hover:bg-[#f5f5f5] dark:hover:bg-dark-alt transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <FaTimes className="text-lg" /> : <FaBars className="text-lg" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#e8e8e8] dark:border-dark-border bg-white dark:bg-dark-surface px-4 py-3 space-y-1">
          <NavLink to="/" className={mobileLinkClass} end onClick={() => setMobileOpen(false)}>
            <FaHome className="text-lg shrink-0" /> Home
          </NavLink>
          <NavLink to="/listings" className={mobileLinkClass} onClick={() => setMobileOpen(false)}>
            <BsGrid3X3Gap className="text-lg shrink-0" /> Listings
          </NavLink>
          <NavLink to="/explore" className={mobileLinkClass} onClick={() => setMobileOpen(false)}>
            <MdExplore className="text-lg shrink-0" /> Explore
          </NavLink>
          {isAuthenticated && (
            <NavLink to="/bookings" className={mobileLinkClass} onClick={() => setMobileOpen(false)}>
              <FiCalendar className="text-lg shrink-0" /> My Bookings
            </NavLink>
          )}
          {isAuthenticated && user?.role === 'ADMIN' && (
            <NavLink to="/admin" className={mobileLinkClass} onClick={() => setMobileOpen(false)}>
              <MdDashboard className="text-lg shrink-0" /> Admin
            </NavLink>
          )}
          {isAuthenticated && user?.role !== 'ADMIN' && (
            <NavLink to="/dashboard" className={mobileLinkClass} onClick={() => setMobileOpen(false)}>
              <MdDashboard className="text-lg shrink-0" /> Dashboard
            </NavLink>
          )}
          {isAuthenticated && (user?.role === 'HOST' || user?.role === 'ADMIN') && (
            <NavLink to="/host/listings/new" className={mobileLinkClass} onClick={() => setMobileOpen(false)}>
              <FiPlus className="text-lg shrink-0" /> Add Listing
            </NavLink>
          )}
          <NavLink to="/about" className={mobileLinkClass} onClick={() => setMobileOpen(false)}>
            <FiInfo className="text-lg shrink-0" /> About
          </NavLink>

          <div className="border-t border-[#f0f0f0] dark:border-dark-border my-2" />

          {isAuthenticated ? (
            <div className="flex items-center justify-between px-4 py-2">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-brand flex items-center justify-center text-white font-bold">
                  {(user?.name?.[0] ?? 'U').toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#111111] dark:text-[#e8e8ea]">{user?.name}</p>
                  <p className="text-xs text-[#777777]">{user?.email}</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-sm text-error font-medium px-3 py-2 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                <FiLogOut /> Sign out
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2 px-1 pt-1">
              <NavLink
                to="/login"
                className="flex items-center justify-center gap-2 py-2.5 border border-[#e8e8e8] dark:border-dark-border text-[#111111] dark:text-[#e8e8ea] font-semibold rounded-xl no-underline text-sm hover:bg-[#f5f5f5] dark:hover:bg-dark-alt transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                <FaUser className="text-xs" /> Sign in
              </NavLink>
              <NavLink
                to="/signup"
                className="flex items-center justify-center gap-2 py-2.5 bg-brand text-white font-semibold rounded-xl no-underline text-sm hover:bg-brand-dark transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                <FiUserPlus className="text-base" /> Sign up
              </NavLink>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
