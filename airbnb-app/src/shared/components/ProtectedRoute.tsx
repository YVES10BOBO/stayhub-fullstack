import { Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../features/auth/hooks/useAuth';
import type { ReactNode } from 'react';
import { useRef } from 'react';

interface Props {
  children: ReactNode;
}

export function ProtectedRoute({ children }: Props) {
  const { isAuthenticated } = useAuth();
  const toastShown = useRef(false);

  if (!isAuthenticated) {
    if (!toastShown.current) {
      toastShown.current = true;
      setTimeout(() => {
        toast('Please log in to access this page', {
          icon: '🔒',
          style: { borderRadius: '12px', background: '#1a1a1f', color: '#e8e8ea' },
        });
      }, 0);
    }
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
