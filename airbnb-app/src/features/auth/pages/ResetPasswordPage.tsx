import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaHome } from 'react-icons/fa';
import { FiEye, FiEyeOff, FiLock } from 'react-icons/fi';
import clsx from 'clsx';
import { api } from '../../../lib/api';
import { validateConfirmPassword, validatePassword } from '../../../shared/lib/validation';

export default function ResetPasswordPage() {
  const { token } = useParams<{ token: string }>();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    const pwErr = validatePassword(password, 8);
    const confirmErr = validateConfirmPassword(password, confirm);
    if (pwErr || confirmErr) {
      setError(pwErr ?? confirmErr ?? 'Invalid password');
      return;
    }

    if (!token) {
      setError('Invalid reset link. Please request a new one.');
      return;
    }

    setLoading(true);
    try {
      await api.post<{ message: string }>(`/auth/reset-password/${token}`, { password });
      toast.success('Password updated! You can sign in now.');
      navigate('/login', { replace: true });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message.includes('Invalid or expired')
            ? 'This reset link is invalid or has expired. Request a new one.'
            : err.message
          : 'Could not reset password. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-[#f7f7f7] dark:bg-dark-bg">
      <div className="w-full max-w-md">
        <div className="flex items-center gap-2 mb-8 justify-center">
          <FaHome className="text-brand text-2xl" />
          <span className="text-xl font-bold">Stay<span className="text-brand">Hub</span></span>
        </div>

        <div className="card-base p-8">
          <h1 className="text-2xl font-bold text-[#111111] dark:text-[#e8e8ea] mb-1">Set new password</h1>
          <p className="text-[#777777] dark:text-[#9090a0] text-sm mb-6">
            Choose a strong password with at least 8 characters.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {error && (
              <div className="p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-error/30 text-error text-sm" role="alert">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="new-password" className="block text-sm font-semibold mb-1.5">
                New password <span className="text-error">*</span>
              </label>
              <div className="relative">
                <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#888888]" />
                <input
                  id="new-password"
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-base pl-10 pr-10"
                  placeholder="Min. 8 characters"
                  autoComplete="new-password"
                />
                <button type="button" onClick={() => setShowPw((s) => !s)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#888888]">
                  {showPw ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="confirm-password" className="block text-sm font-semibold mb-1.5">
                Confirm password <span className="text-error">*</span>
              </label>
              <div className="relative">
                <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#888888]" />
                <input
                  id="confirm-password"
                  type={showConfirm ? 'text' : 'password'}
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  className={clsx(
                    'input-base pl-10 pr-10',
                    confirm && confirm !== password && 'border-error'
                  )}
                  placeholder="Repeat password"
                  autoComplete="new-password"
                />
                <button type="button" onClick={() => setShowConfirm((s) => !s)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#888888]">
                  {showConfirm ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
              {confirm && confirm !== password && (
                <p className="text-xs text-error mt-1">Passwords do not match</p>
              )}
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60">
              {loading ? 'Updating...' : 'Update password'}
            </button>
          </form>

          <p className="text-sm text-center mt-6 text-[#777777]">
            <Link to="/forgot-password" className="text-brand font-semibold hover:underline">
              Request a new link
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
