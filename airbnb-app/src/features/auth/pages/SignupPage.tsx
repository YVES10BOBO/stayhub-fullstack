import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaHome, FaUser, FaUserTie } from 'react-icons/fa';
import { FiEye, FiEyeOff, FiMail, FiLock, FiUser, FiPhone, FiCheck } from 'react-icons/fi';
import clsx from 'clsx';
import { useAuth } from '../hooks/useAuth';
import type { RegisterData } from '../types';
import {
  validateConfirmPassword,
  validateEmail,
  validateName,
  validatePassword,
  validatePhone,
  type FieldErrors,
} from '../../../shared/lib/validation';

const BG_IMAGE =
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1920&auto=format&fit=crop';

const ROLE_CARDS = [
  {
    role: 'GUEST' as const,
    icon: FaUser,
    label: 'Guest',
    tagline: 'Browse & book stays',
    perks: ['Discover unique properties', 'Save favourites', 'Manage bookings'],
    color: 'guest',
  },
  {
    role: 'HOST' as const,
    icon: FaUserTie,
    label: 'Host',
    tagline: 'List & earn income',
    perks: ['List your property', 'Set your own price', 'Manage reservations'],
    color: 'host',
  },
];

export default function SignupPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState<RegisterData>({ name: '', email: '', phone: '', password: '', role: 'GUEST' });
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  function set(field: keyof RegisterData, value: string) {
    setForm((p) => ({ ...p, [field]: value }));
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      if (field === 'password') delete next.confirmPassword;
      return next;
    });
    setFormError('');
  }

  function setConfirm(value: string) {
    setConfirmPassword(value);
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next.confirmPassword;
      return next;
    });
    setFormError('');
  }

  function validate(): boolean {
    const errors: FieldErrors = {};
    const nameErr = validateName(form.name);
    const emailErr = validateEmail(form.email);
    const phoneErr = validatePhone(form.phone);
    const pwErr = validatePassword(form.password);
    const confirmErr = validateConfirmPassword(form.password, confirmPassword);
    if (nameErr) errors.name = nameErr;
    if (emailErr) errors.email = emailErr;
    if (phoneErr) errors.phone = phoneErr;
    if (pwErr) errors.password = pwErr;
    if (confirmErr) errors.confirmPassword = confirmErr;
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;

    setLoading(true);
    try {
      await register(form);
      toast.success('Account created successfully! Welcome to StayHub.');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Registration failed. Please try again.';
      setFormError(
        msg.includes('already exists')
          ? 'This email is already registered. Try signing in instead.'
          : msg
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex">

      {/* ── Left panel ─────────────────────────────────────────────────── */}
      <div className="hidden lg:flex lg:w-[52%] flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${BG_IMAGE})` }} />
        <div className="absolute inset-0 bg-[#0d0805]/72" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        <div className="relative z-10 text-center max-w-sm px-10 text-white">
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-10 h-10 bg-brand/25 backdrop-blur-sm rounded-xl flex items-center justify-center border border-brand/35">
              <FaHome className="text-brand text-xl" />
            </div>
            <span className="text-3xl font-bold tracking-tight">StayHub</span>
          </div>

          <h2 className="text-4xl font-bold mb-4 leading-tight">
            Join our global community
          </h2>
          <p className="text-white/70 text-base leading-relaxed mb-10">
            Whether you're here to explore or to host — StayHub has a place for you.
          </p>

          {/* Role preview cards */}
          <div className="space-y-3 text-left">
            {ROLE_CARDS.map(({ role, icon: Icon, label, tagline, perks }) => (
              <div
                key={role}
                className={clsx(
                  'flex gap-3 rounded-2xl p-4 border transition-all',
                  form.role === role
                    ? 'bg-white/15 border-white/30'
                    : 'bg-white/5 border-white/10'
                )}
              >
                <div className="w-9 h-9 rounded-xl bg-brand/30 flex items-center justify-center shrink-0">
                  <Icon className="text-white text-sm" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{label} — {tagline}</p>
                  <div className="flex flex-col gap-0.5 mt-1">
                    {perks.map((p) => (
                      <span key={p} className="text-xs text-white/60 flex items-center gap-1">
                        <FiCheck className="text-brand text-xs shrink-0" /> {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right panel ────────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-[#f7f7f7] dark:bg-dark-bg overflow-y-auto">
        <div className="w-full max-w-[420px] py-8">

          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-6 lg:hidden">
            <FaHome className="text-brand text-2xl" />
            <span className="text-xl font-bold text-[#111111] dark:text-[#e8e8ea]">
              Stay<span className="text-brand">Hub</span>
            </span>
          </div>

          <div className="card-base p-8">
            <h1 className="text-2xl font-bold text-[#111111] dark:text-[#e8e8ea] mb-1">
              Create your account
            </h1>
            <p className="text-[#777777] dark:text-[#9090a0] text-sm mb-6">
              Free forever — no credit card required.
            </p>

            {/* ── Role Cards ─────────────────────────────────────────── */}
            <p className="text-xs font-bold text-[#777777] dark:text-[#9090a0] uppercase tracking-wider mb-3">
              I want to join as
            </p>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {ROLE_CARDS.map(({ role, icon: Icon, label, tagline }) => {
                const selected = form.role === role;
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => set('role', role)}
                    className={clsx(
                      'relative flex flex-col items-center text-center gap-2.5 py-5 px-3 rounded-2xl border-2 transition-all duration-200',
                      selected
                        ? 'border-brand bg-brand/5 text-brand shadow-sm'
                        : 'border-[#e8e8e8] dark:border-dark-border text-[#666666] dark:text-[#9090a0] hover:border-brand/40 hover:text-brand'
                    )}
                  >
                    {/* Checkmark */}
                    {selected && (
                      <div className="absolute top-2.5 right-2.5 w-5 h-5 bg-brand rounded-full flex items-center justify-center">
                        <FiCheck className="text-white text-xs" />
                      </div>
                    )}
                    <div className={clsx(
                      'w-11 h-11 rounded-xl flex items-center justify-center transition-colors',
                      selected ? 'bg-brand/12' : 'bg-[#f5f5f5] dark:bg-dark-alt'
                    )}>
                      <Icon className={clsx('text-xl', selected ? 'text-brand' : 'text-[#777777] dark:text-[#9090a0]')} />
                    </div>
                    <div>
                      <p className="font-bold text-sm leading-none">{label}</p>
                      <p className="text-[11px] opacity-65 mt-1 leading-tight">{tagline}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* ── Form ───────────────────────────────────────────────── */}
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {formError && (
                <div className="p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-error/30 text-error text-sm font-medium" role="alert">
                  {formError}
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-[#111111] dark:text-[#e8e8ea] mb-1.5">
                  Full name <span className="text-error">*</span>
                </label>
                <div className="relative">
                  <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#aaaaaa] text-base" />
                  <input type="text" value={form.name} onChange={(e) => set('name', e.target.value)}
                    placeholder="Jane Smith"
                    className={clsx('input-base pl-10', fieldErrors.name && 'border-error focus:ring-error/40')}
                    autoComplete="name" />
                </div>
                {fieldErrors.name && <p className="text-xs text-error mt-1">{fieldErrors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#111111] dark:text-[#e8e8ea] mb-1.5">
                  Email address <span className="text-error">*</span>
                </label>
                <div className="relative">
                  <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#aaaaaa] text-base" />
                  <input type="email" value={form.email} onChange={(e) => set('email', e.target.value)}
                    placeholder="you@example.com"
                    className={clsx('input-base pl-10', fieldErrors.email && 'border-error focus:ring-error/40')}
                    autoComplete="email" />
                </div>
                {fieldErrors.email && <p className="text-xs text-error mt-1">{fieldErrors.email}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#111111] dark:text-[#e8e8ea] mb-1.5">
                  Phone number <span className="text-error">*</span>
                </label>
                <div className="relative">
                  <FiPhone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#aaaaaa] text-base" />
                  <input type="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)}
                    placeholder="+1 555 000 0000"
                    className={clsx('input-base pl-10', fieldErrors.phone && 'border-error focus:ring-error/40')}
                    autoComplete="tel" />
                </div>
                {fieldErrors.phone && <p className="text-xs text-error mt-1">{fieldErrors.phone}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#111111] dark:text-[#e8e8ea] mb-1.5">
                  Password <span className="text-error">*</span>
                </label>
                <div className="relative">
                  <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#aaaaaa] text-base" />
                  <input type={showPw ? 'text' : 'password'} value={form.password}
                    onChange={(e) => set('password', e.target.value)}
                    placeholder="Min. 8 characters"
                    className={clsx('input-base pl-10 pr-10', fieldErrors.password && 'border-error focus:ring-error/40')}
                    autoComplete="new-password" />
                  <button type="button" onClick={() => setShowPw((s) => !s)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#aaaaaa] hover:text-[#111111] dark:hover:text-[#e8e8ea] transition-colors">
                    {showPw ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
                {fieldErrors.password && <p className="text-xs text-error mt-1">{fieldErrors.password}</p>}
                {!fieldErrors.password && <p className="text-xs text-[#888888] dark:text-[#6b6b7a] mt-1">At least 8 characters</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#111111] dark:text-[#e8e8ea] mb-1.5">
                  Confirm password <span className="text-error">*</span>
                </label>
                <div className="relative">
                  <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#aaaaaa] text-base" />
                  <input type={showConfirm ? 'text' : 'password'} value={confirmPassword}
                    onChange={(e) => setConfirm(e.target.value)}
                    placeholder="Repeat your password"
                    className={clsx(
                      'input-base pl-10 pr-10',
                      (fieldErrors.confirmPassword || (confirmPassword && confirmPassword !== form.password)) &&
                        'border-error focus:ring-error/40'
                    )}
                    autoComplete="new-password" />
                  <button type="button" onClick={() => setShowConfirm((s) => !s)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#aaaaaa] hover:text-[#111111] dark:hover:text-[#e8e8ea] transition-colors">
                    {showConfirm ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
                {fieldErrors.confirmPassword && (
                  <p className="text-xs text-error mt-1">{fieldErrors.confirmPassword}</p>
                )}
                {!fieldErrors.confirmPassword && confirmPassword && confirmPassword !== form.password && (
                  <p className="text-xs text-error mt-1">Passwords do not match</p>
                )}
              </div>

              <button type="submit" disabled={loading}
                className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed mt-2">
                {loading ? (
                  <><span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Creating account...</>
                ) : (
                  `Create ${form.role === 'HOST' ? 'Host' : 'Guest'} Account`
                )}
              </button>
            </form>

            <p className="text-xs text-[#aaaaaa] dark:text-[#6b6b7a] text-center mt-4 leading-relaxed">
              By signing up you agree to our{' '}
              <a href="#" className="text-brand hover:underline">Terms</a> and{' '}
              <a href="#" className="text-brand hover:underline">Privacy Policy</a>
            </p>

            {/* Sign in link */}
            <div className="border-t border-[#f0f0f0] dark:border-dark-border mt-6 pt-5 text-center">
              <p className="text-sm text-[#777777] dark:text-[#9090a0]">
                Already have an account?{' '}
                <Link to="/login" className="text-brand font-semibold hover:underline">Sign in</Link>
              </p>
            </div>
          </div>

          <div className="mt-4 text-center">
            <Link to="/" className="text-sm text-[#aaaaaa] dark:text-[#6b6b7a] hover:text-brand transition-colors">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
