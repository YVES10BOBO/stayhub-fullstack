export interface AuthUser {
  id: string;
  email: string;
  name: string;
  username: string;
  role: 'GUEST' | 'HOST' | 'ADMIN';
  phone?: string;
  avatar?: string | null;
}

export interface AuthContextValue {
  isAuthenticated: boolean;
  user: AuthUser | null;
  login: (email: string, password: string) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
}

export interface RegisterData {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: 'GUEST' | 'HOST';
}

/** Shape returned by POST /auth/login */
export interface LoginResponse {
  token: string;
  user: AuthUser;
}
