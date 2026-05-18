import { createContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { api } from '../../../lib/api';
import type { AuthContextValue, AuthUser, LoginResponse, RegisterData } from '../types';

export const AuthContext = createContext<AuthContextValue | null>(null);

function saveSession(token: string, user: AuthUser) {
  localStorage.setItem('auth_token', token);
  localStorage.setItem('auth_user', JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem('auth_token');
  localStorage.removeItem('auth_user');
}

function loadStoredUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem('auth_user');
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(loadStoredUser);
  const [ready, setReady] = useState(false);

  // On mount: verify stored token is still valid
  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    if (!token) { setReady(true); return; }

    api.get<AuthUser>('/auth/me')
      .then((me) => {
        setUser(me);
        localStorage.setItem('auth_user', JSON.stringify(me));
      })
      .catch(() => {
        clearSession();
        setUser(null);
      })
      .finally(() => setReady(true));
  }, []);

  async function login(email: string, password: string): Promise<void> {
    const { token, user: me } = await api.post<LoginResponse>('/auth/login', { email, password });
    saveSession(token, me);
    setUser(me);
  }

  async function register(data: RegisterData): Promise<void> {
    // Derive a username from the email prefix (backend requires it)
    const username = data.email.split('@')[0].toLowerCase().replace(/[^a-z0-9_]/g, '_');

    // Register — backend returns the created user (no token yet)
    await api.post<AuthUser>('/auth/register', {
      name: data.name,
      email: data.email,
      phone: data.phone,
      password: data.password,
      role: data.role,
      username,
    });

    // Auto-login after successful registration
    const { token, user: me } = await api.post<LoginResponse>('/auth/login', {
      email: data.email,
      password: data.password,
    });
    saveSession(token, me);
    setUser(me);
  }

  function logout() {
    clearSession();
    setUser(null);
  }

  // Don't render children until we've verified the token
  if (!ready) return null;

  return (
    <AuthContext.Provider value={{ isAuthenticated: user !== null, user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
