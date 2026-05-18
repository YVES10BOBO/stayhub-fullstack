import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';
import { Navbar } from './shared/components/Navbar';
import { Footer } from './shared/components/Footer';
import { ProtectedRoute } from './shared/components/ProtectedRoute';
import { HostRoute } from './shared/components/HostRoute';
import { AdminRoute } from './shared/components/AdminRoute';
import { NotFound } from './shared/components/NotFound';
import { Spinner } from './shared/components/Spinner';
import { LoginPage, SignupPage } from './features/auth';

const ForgotPasswordPage = lazy(() => import('./features/auth/pages/ForgotPasswordPage'));
const ResetPasswordPage = lazy(() => import('./features/auth/pages/ResetPasswordPage'));
const CreateListingPage = lazy(() => import('./features/listings/pages/CreateListingPage'));
const MyBookingsPage = lazy(() => import('./features/bookings/pages/MyBookingsPage'));
const AdminDashboardPage = lazy(() => import('./features/admin/pages/AdminDashboardPage'));

const HomePage       = lazy(() => import('./pages/HomePage'));
const ListingsPage   = lazy(() => import('./features/listings/pages/ListingsPage'));
const ExplorePage    = lazy(() => import('./pages/ExplorePage'));
const AboutPage      = lazy(() => import('./pages/AboutPage'));
const ListingDetail  = lazy(() => import('./features/listings/pages/ListingDetail'));
const DashboardPage  = lazy(() => import('./features/auth/pages/DashboardPage'));

const ComingSoon = lazy(() => Promise.resolve({
  default: function ComingSoon() {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 text-center px-6">
        <span className="text-6xl">🚀</span>
        <h2 className="text-2xl font-bold text-[#111111] dark:text-[#e8e8ea]">Coming Soon</h2>
        <p className="text-[#777777] dark:text-[#9090a0] max-w-sm">
          This feature is being built next. Check back soon!
        </p>
      </div>
    );
  },
}));

NProgress.configure({ showSpinner: false, speed: 400 });

function AppContent() {
  const location = useLocation();

  useEffect(() => {
    NProgress.start();
    const timer = setTimeout(() => NProgress.done(), 100);
    return () => { clearTimeout(timer); NProgress.done(); };
  }, [location.pathname]);

  const isAuthPage = ['/login', '/signup', '/forgot-password'].includes(location.pathname)
    || location.pathname.startsWith('/reset-password');

  return (
    <div className="flex flex-col min-h-screen">
      {!isAuthPage && <Navbar />}

      <main className="flex-1">
        <Suspense fallback={
          <div className="flex items-center justify-center min-h-[60vh]">
            <Spinner />
          </div>
        }>
          <Routes>
            {/* Public */}
            <Route path="/"             element={<HomePage />} />
            <Route path="/listings"     element={<ListingsPage />} />
            <Route path="/listings/:id" element={<ListingDetail />} />
            <Route path="/explore"      element={<ExplorePage />} />
            <Route path="/about"        element={<AboutPage />} />
            <Route path="/login"        element={<LoginPage />} />
            <Route path="/signup"       element={<SignupPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
            <Route path="/become-host"  element={<ComingSoon />} />

            {/* Protected — guest */}
            <Route path="/bookings" element={
              <ProtectedRoute><MyBookingsPage /></ProtectedRoute>
            } />

            {/* Protected — dashboard */}
            <Route path="/dashboard" element={
              <ProtectedRoute><DashboardPage /></ProtectedRoute>
            } />

            {/* Protected — host only */}
            <Route path="/host/listings/new" element={
              <HostRoute><CreateListingPage /></HostRoute>
            } />

            {/* Protected — admin (Assignment 4) */}
            <Route path="/admin" element={
              <AdminRoute><AdminDashboardPage /></AdminRoute>
            } />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      {!isAuthPage && <Footer />}
    </div>
  );
}

export default function App() {
  return <AppContent />;
}
