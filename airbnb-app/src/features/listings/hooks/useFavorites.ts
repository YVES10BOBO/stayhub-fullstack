import toast from 'react-hot-toast';
import { useStore } from '../../../store/StoreContext';

export function useFavorites() {
  const { state, dispatch } = useStore();

  function toggle(id: string, title: string) {
    const isSavedNow = state.saved.includes(id);
    dispatch({ type: 'TOGGLE_FAVORITE', payload: id });

    if (isSavedNow) {
      toast(`Removed: ${title}`, {
        icon: '🖤',
        style: {
          borderRadius: '12px',
          background: '#1a1a1f',
          color: '#e8e8ea',
          fontSize: '14px',
        },
      });
    } else {
      toast.success(`Saved: ${title}`, {
        style: {
          borderRadius: '12px',
          background: '#FF4A2A',
          color: '#fff',
          fontWeight: '600',
          fontSize: '14px',
        },
        iconTheme: { primary: '#fff', secondary: '#FF4A2A' },
      });
    }
  }

  function isSaved(id: string) {
    return state.saved.includes(id);
  }

  return { toggle, count: state.saved.length, isSaved };
}
