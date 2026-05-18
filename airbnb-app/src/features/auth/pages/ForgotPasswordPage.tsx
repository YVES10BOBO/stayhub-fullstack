import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaHome } from 'react-icons/fa';
import { FiMail } from 'react-icons/fi';
import clsx from 'clsx';
import toast from 'react-hot-toast';
import { api } from '../../../lib/api';
import { validateEmail } from '../../../shared/lib/validation';

const BG_IMAGE =
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1920&auto=format&fit=crop';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    const emailErr = validateEmail(email);
    if (emailErr) {
      setError(emailErr);
      return;
    }

    setLoading(true);
    try {
      const res = await api.post<{ message: string; devResetLink?: string }>(
        '/auth/forgot-password',
        { email: email.trim().toLowerCase() }
      );
      if (res.devResetLink && import.meta.env.DEV) {
        console.info('Dev reset link:', res.devResetLink);
        toast('Email could not be sent. Open the browser console for your reset link.', {
          icon: '🔗',
          duration: 6000,
        });
      }
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-[52%] flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${BG_IMAGE})` }} />
        <div className="absolute inset-0 bg-brand/70" />
        <div className="relative z-10 text-center max-w-sm px-10 text-white">
          <FaHome className="text-4xl mx-auto mb-4 opacity-90" />
          <h2 className="text-3xl font-bold mb-3">Forgot your password?</h2>
          <p className="text-white/80 text-sm leading-relaxed">
            Enter your email and we will send you a link to reset your password.
          </p>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-[#f7f7f7] dark:bg-dark-bg">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <FaHome className="text-brand text-2xl" />
            <span className="text-xl font-bold">Stay<span className="text-brand">Hub</span></span>
          </div>

          <div className="card-base p-8">
            <h1 className="text-2xl font-bold text-[#111111] dark:text-[#e8e8ea] mb-1">Reset password</h1>
            <p className="text-[#777777] dark:text-[#9090a0] text-sm mb-6">
              {sent
                ? 'If an account exists for that email, you will receive reset instructions shortly.'
                : 'We will email you a secure link to choose a new password.'}
            </p>

            {sent ? (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-300 text-sm">
                  Check your inbox (and spam folder). The link expires in 1 hour.
                </div>
                <Link to="/login" className="btn-primary w-full block text-center no-underline">
                  Back to sign in
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {error && (
                  <div className="p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-error/30 text-error text-sm" role="alert">
                    {error}
                  </div>
                )}
                <div>
                  <label htmlFor="forgot-email" className="block text-sm font-semibold mb-1.5">
                    Email address <span className="text-error">*</span>
                  </label>
                  <div className="relative">
                    <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#888888]" />
                    <input
                      id="forgot-email"
                      type="email"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); setError(''); }}
                      placeholder="you@example.com"
                      className={clsx('input-base pl-10', error && 'border-error')}
                      autoComplete="email"
                    />
                  </div>
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60">
                  {loading ? 'Sending...' : 'Send reset link'}
                </button>
              </form>
            )}

            <p className="text-sm text-center mt-6 text-[#777777]">
              Remember your password?{' '}
              <Link to="/login" className="text-brand font-semibold hover:underline">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
