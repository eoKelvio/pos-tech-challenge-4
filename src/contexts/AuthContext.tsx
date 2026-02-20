import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import * as SecureStore from 'expo-secure-store';
import api, { TOKEN_KEY } from '../api/api';
import { User } from '../types/User';

interface AuthState {
  token: string | null;
  authenticated: boolean;
  isGuest: boolean;
  isLoading: boolean;
}

interface AuthContextProps {
  authState: AuthState;
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  enterAsGuest: () => void;
}

const AuthContext = createContext<AuthContextProps>({} as AuthContextProps);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [authState, setAuthState] = useState<AuthState>({
    token: null,
    authenticated: false,
    isGuest: false,
    isLoading: true,
  });
  const [user, setUser] = useState<User | null>(null);

  const logout = useCallback(async () => {
    await SecureStore.deleteItemAsync(TOKEN_KEY).catch(() => {});
    api.defaults.headers.common['Authorization'] = '';
    setUser(null);
    setAuthState({ token: null, authenticated: false, isGuest: false, isLoading: false });
  }, []);

  useEffect(() => {
    const loadToken = async () => {
      const token = await SecureStore.getItemAsync(TOKEN_KEY).catch(() => null);
      if (token) {
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        try {
          const res = await api.get<User>('/auth/me');
          setUser(res.data);
          setAuthState({ token, authenticated: true, isGuest: false, isLoading: false });
        } catch {
          await logout();
        }
      } else {
        setAuthState({ token: null, authenticated: false, isGuest: false, isLoading: false });
      }
    };
    loadToken();
  }, [logout]);

  useEffect(() => {
    const interceptor = api.interceptors.response.use(
      (r) => r,
      async (error) => {
        const url: string = error.config?.url ?? '';
        // Não faz logout em erros de autenticação (signin/signup)
        if (error.response?.status === 401 && !url.includes('/auth/signin') && !url.includes('/auth/signup')) {
          await logout();
        }
        return Promise.reject(error);
      }
    );
    return () => api.interceptors.response.eject(interceptor);
  }, [logout]);

  const login = async (email: string, password: string) => {
    const res = await api.post<{ accessToken: string }>('/auth/signin', { email, password });
    const { accessToken } = res.data;
    api.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
    const userRes = await api.get<User>('/auth/me');
    await SecureStore.setItemAsync(TOKEN_KEY, accessToken);
    setUser(userRes.data);
    setAuthState({ token: accessToken, authenticated: true, isGuest: false, isLoading: false });
  };

  const enterAsGuest = () => {
    setAuthState({ token: null, authenticated: false, isGuest: true, isLoading: false });
  };

  return (
    <AuthContext.Provider value={{ authState, user, login, logout, enterAsGuest }}>
      {children}
    </AuthContext.Provider>
  );
};
