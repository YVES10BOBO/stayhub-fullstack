import { useEffect, useState } from 'react';
import type { Listing } from '../types';
import { fetchListingById } from '../api/listingsApi';

export function useListing(id: string | undefined) {
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      setError('Invalid listing');
      return;
    }

    const listingId = id;
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchListingById(listingId);
        if (!cancelled) setListing(data);
      } catch (err) {
        if (!cancelled) {
          setListing(null);
          setError(err instanceof Error ? err.message : 'Failed to load listing');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, [id]);

  return { listing, loading, error };
}
