import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center">
      <div className="text-8xl mb-6">🗺️</div>
      <h1 className="text-5xl font-bold text-[#111111] dark:text-[#e8e8ea] mb-3">404</h1>
      <h2 className="text-xl font-semibold text-[#555555] dark:text-[#b0b0ba] mb-2">
        Page not found
      </h2>
      <p className="text-[#888888] dark:text-[#6b6b7a] max-w-sm mb-8">
        Looks like you've ventured off the map. This page doesn't exist or has been moved.
      </p>
      <Link to="/" className="btn-primary">
        Back to Home
      </Link>
    </div>
  );
}
