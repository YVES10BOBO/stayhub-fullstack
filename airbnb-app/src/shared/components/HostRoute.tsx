import { Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useRef } from 'react';
import type { ReactNode } from 'react';
import { useAuth } from '../../features/auth/hooks/useAuth';

interface Props {
  children: ReactNode;
}

export function HostRoute({ children }: Props) {
  const { isAuthenticated, user } = useAuth();
  const toastShown = useRef(false);

  if (!isAuthenticated) {
    if (!toastShown.current) {
      toastShown.current = true;
      setTimeout(() => {
        toast('Please log in as a host to continue', { icon: '🔒' });
      }, 0);
    }
    return <Navigate to="/login" replace />;
  }

  if (user?.role !== 'HOST' && user?.role !== 'ADMIN') {
    if (!toastShown.current) {
      toastShown.current = true;
      setTimeout(() => {
        toast('Only hosts can add listings', { icon: '🏠' });
      }, 0);
    }
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}
