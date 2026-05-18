import type { ReactNode } from 'react';

interface Props {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
}

export function FormField({ label, htmlFor, required, error, hint, children }: Props) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-sm font-semibold text-[#111111] dark:text-[#e8e8ea] mb-1.5">
        {label}
        {required && <span className="text-error ml-0.5" aria-hidden="true">*</span>}
      </label>
      {children}
      {hint && !error && (
        <p className="text-xs text-[#888888] dark:text-[#6b6b7a] mt-1">{hint}</p>
      )}
      {error && (
        <p id={`${htmlFor}-error`} className="text-xs text-error mt-1 font-medium" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
