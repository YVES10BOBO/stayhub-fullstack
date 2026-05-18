import { FaHeart } from 'react-icons/fa';

interface Props {
  count: number;
}

export function SavedBadge({ count }: Props) {
  if (count === 0) return null;

  return (
    <div className="flex items-center gap-1.5 bg-brand/10 dark:bg-brand/20 text-brand px-3 py-1.5 rounded-full text-sm font-semibold">
      <FaHeart className="text-xs" />
      <span>
        {count} {count === 1 ? 'saved' : 'saved'}
      </span>
    </div>
  );
}
