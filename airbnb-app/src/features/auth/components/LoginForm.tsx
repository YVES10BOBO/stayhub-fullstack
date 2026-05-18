import { useState } from 'react';
import toast from 'react-hot-toast';
import { FiEye, FiEyeOff, FiMail, FiLock } from 'react-icons/fi';
import clsx from 'clsx';
import { useAuth } from '../hooks/useAuth';
import { FormField } from './FormField';
import { validateEmail, validatePassword, type FieldErrors } from '../../../shared/lib/validation';

interface Props {
  onSuccess: () => void;
}

export function LoginForm({ onSuccess }: Props) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  function validate(): boolean {
    const errors: FieldErrors = {};
    const emailErr = validateEmail(email);
    const pwErr = validatePassword(password, 8);
    if (emailErr) errors.email = emailErr;
    if (pwErr) errors.password = pwErr;
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function clearField(field: string) {
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
    setFormError('');
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;

    setLoading(true);
    try {
      await login(email.trim(), password);
      toast.success('Welcome back! You are signed in.');
      onSuccess();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Login failed. Please try again.';
      setFormError(msg === 'Invalid credentials' ? 'Email or password is incorrect.' : msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 w-full" noValidate>
      {formError && (
        <div className="p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-error/30 text-error text-sm font-medium" role="alert">
          {formError}
        </div>
      )}

      <FormField label="Email address" htmlFor="login-email" required error={fieldErrors.email}>
        <div className="relative">
          <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#888888] text-base" />
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); clearField('email'); }}
            placeholder="you@example.com"
            className={clsx('input-base pl-10', fieldErrors.email && 'border-error focus:ring-error/40')}
            autoComplete="email"
            aria-invalid={!!fieldErrors.email}
            aria-describedby={fieldErrors.email ? 'login-email-error' : undefined}
          />
        </div>
      </FormField>

      <FormField
        label="Password"
        htmlFor="login-password"
        required
        error={fieldErrors.password}
        hint="At least 8 characters"
      >
        <div className="relative">
          <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#888888] text-base" />
          <input
            id="login-password"
            type={showPw ? 'text' : 'password'}
            value={password}
            onChange={(e) => { setPassword(e.target.value); clearField('password'); }}
            placeholder="••••••••"
            className={clsx('input-base pl-10 pr-10', fieldErrors.password && 'border-error focus:ring-error/40')}
            autoComplete="current-password"
            aria-invalid={!!fieldErrors.password}
            aria-describedby={fieldErrors.password ? 'login-password-error' : undefined}
          />
          <button
            type="button"
            onClick={() => setShowPw((s) => !s)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#888888] hover:text-[#111111] dark:hover:text-[#e8e8ea] transition-colors"
          >
            {showPw ? <FiEyeOff /> : <FiEye />}
          </button>
        </div>
      </FormField>

      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
            Signing in...
          </>
        ) : (
          'Sign in'
        )}
      </button>
    </form>
  );
}
