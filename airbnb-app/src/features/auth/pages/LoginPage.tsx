import { useNavigate, Link } from 'react-router-dom';
import { FaHome } from 'react-icons/fa';
import { LoginForm } from '../components/LoginForm';

const BG_IMAGE =
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1920&auto=format&fit=crop';

export default function LoginPage() {
  const navigate = useNavigate();

  function handleSuccess() {
    navigate('/dashboard', { replace: true });
  }

  return (
    <div className="min-h-screen flex">
      {/* ── Left panel ─────────────────────────────────────────────────── */}
      <div className="hidden lg:flex lg:w-[52%] flex-col items-center justify-center relative overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${BG_IMAGE})` }}
        />
        {/* Brand color overlay */}
        <div className="absolute inset-0 bg-brand/70" />
        {/* Dark vignette bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        <div className="relative z-10 text-center max-w-sm px-10 text-white">
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <FaHome className="text-white text-xl" />
            </div>
            <span className="text-3xl font-bold tracking-tight">StayHub</span>
          </div>

          <h2 className="text-4xl font-bold mb-4 leading-tight">
            Your next adventure starts here
          </h2>
          <p className="text-white/80 text-base leading-relaxed">
            Thousands of unique stays worldwide — from beachfront villas to cosy mountain cabins.
          </p>

          {/* Stats */}
          <div className="mt-10 grid grid-cols-3 gap-3 text-center">
            {[['50+', 'Listings'], ['4', 'Categories'], ['4.9★', 'Avg Rating']].map(
              ([num, label]) => (
                <div key={label} className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                  <div className="text-2xl font-bold">{num}</div>
                  <div className="text-xs text-white/70 mt-1">{label}</div>
                </div>
              )
            )}
          </div>

          {/* Testimonial */}
          <div className="mt-8 bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 text-left">
            <p className="text-sm text-white/90 italic leading-relaxed">
              "Found our dream beach house in minutes. The booking experience was flawless!"
            </p>
            <div className="flex items-center gap-2 mt-3">
              <div className="w-7 h-7 rounded-full bg-white/30 flex items-center justify-center text-xs font-bold">S</div>
              <span className="text-xs text-white/70">Sarah M. — Verified Guest</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Right panel ────────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-[#f7f7f7] dark:bg-dark-bg">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <FaHome className="text-brand text-2xl" />
            <span className="text-xl font-bold text-[#111111] dark:text-[#e8e8ea]">
              Stay<span className="text-brand">Hub</span>
            </span>
          </div>

          <div className="card-base p-8">
            <h1 className="text-2xl font-bold text-[#111111] dark:text-[#e8e8ea] mb-1">
              Welcome back
            </h1>
            <p className="text-[#777777] dark:text-[#9090a0] text-sm mb-6">
              Sign in to your StayHub account to continue
            </p>

            <LoginForm onSuccess={handleSuccess} />

            <p className="text-sm text-center mt-4">
              <Link to="/forgot-password" className="text-brand font-medium hover:underline">
                Forgot your password?
              </Link>
            </p>

            <div className="mt-6 text-center">
              <p className="text-sm text-[#777777] dark:text-[#9090a0]">
                Don't have an account?{' '}
                <Link to="/signup" className="text-brand font-semibold hover:underline">
                  Create one free
                </Link>
              </p>
            </div>
          </div>

          <div className="mt-4 text-center">
            <Link to="/" className="text-sm text-[#aaaaaa] dark:text-[#6b6b7a] hover:text-brand transition-colors">
              ← Back to Explore
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
