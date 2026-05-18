import { useRef, useEffect } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';
import { useStore } from '../../../store/StoreContext';
import { debounce } from 'lodash';
import { useMemo } from 'react';

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { dispatch } = useStore();

  // Auto-focus on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Debounced store dispatch (300ms) — separate from the local onChange
  const debouncedDispatch = useMemo(
    () =>
      debounce((q: string) => {
        dispatch({ type: 'SET_FILTER', payload: q });
      }, 300),
    [dispatch]
  );

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    onChange(e.target.value);
    debouncedDispatch(e.target.value);
  }

  function handleClear() {
    onChange('');
    dispatch({ type: 'SET_FILTER', payload: '' });
    inputRef.current?.focus();
  }

  return (
    <div className="relative flex items-center w-full max-w-xl">
      <FiSearch className="absolute left-4 text-[#888888] dark:text-[#6b6b7a] text-lg pointer-events-none" />
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="Search by city, country, or listing name..."
        className="w-full pl-11 pr-10 py-3 rounded-2xl border border-[#e8e8e8] dark:border-dark-border bg-white dark:bg-dark-surface text-[#111111] dark:text-[#e8e8ea] placeholder-[#888888] dark:placeholder-[#6b6b7a] focus:outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand shadow-sm transition-all duration-200 text-sm"
      />
      {value && (
        <button
          onClick={handleClear}
          className="absolute right-3 text-[#888888] hover:text-[#111111] dark:hover:text-[#e8e8ea] transition-colors"
          aria-label="Clear search"
        >
          <FiX className="text-base" />
        </button>
      )}
    </div>
  );
}
