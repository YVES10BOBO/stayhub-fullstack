import { useEffect } from 'react';
import { useStore } from '../../../store/StoreContext';
import { fetchListings } from '../api/listingsApi';

export function useListings() {
  const { dispatch } = useStore();

  useEffect(() => {
    let cancelled = false;

    async function load() {
      dispatch({ type: 'SET_LOADING', payload: true });
      try {
        const data = await fetchListings();
        if (!cancelled) {
          dispatch({ type: 'SET_LISTINGS', payload: data });
        }
      } catch {
        if (!cancelled) {
          dispatch({ type: 'SET_LISTINGS', payload: [] });
        }
      } finally {
        if (!cancelled) {
          dispatch({ type: 'SET_LOADING', payload: false });
        }
      }
    }

    load();
    return () => { cancelled = true; };
  }, [dispatch]);
}
