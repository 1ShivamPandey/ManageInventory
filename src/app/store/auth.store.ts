import { create } from 'zustand';
import { User } from '@/types';
import { TokenService, UserService } from '@utils/storage';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  accessToken: string | null;

  setUser: (user: User | null) => void;
  setAccessToken: (token: string | null) => void;
  setIsLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  login: (user: User, accessToken: string, refreshToken: string) => void;
  logout: () => void;
  hydrate: () => void;
}

const getStoredAuth = () => {
  const user = UserService.getUser();
  const accessToken = TokenService.getAccessToken() ?? null;
  const isAuthenticated = Boolean(user && accessToken);

  return {
    user: isAuthenticated ? user : null,
    accessToken: isAuthenticated ? accessToken : null,
    isAuthenticated,
  };
};

const storedAuth = getStoredAuth();

export const useAuthStore = create<AuthState>((set) => ({
  user: storedAuth.user,
  isAuthenticated: storedAuth.isAuthenticated,
  isLoading: false,
  error: null,
  accessToken: storedAuth.accessToken,

  setUser: (user) => set({ user, isAuthenticated: !!user }),

  setAccessToken: (token) => set({ accessToken: token }),

  setIsLoading: (loading) => set({ isLoading: loading }),

  setError: (error) => set({ error }),

  login: (user, accessToken, refreshToken) => {
    TokenService.setTokens(accessToken, refreshToken);
    UserService.setUser(user);
    set({
      user,
      accessToken,
      isAuthenticated: true,
      error: null,
    });
  },

  logout: () => {
    TokenService.removeTokens();
    UserService.removeUser();
    set({
      user: null,
      accessToken: null,
      isAuthenticated: false,
      error: null,
    });
  },

  hydrate: () => {
    const user = UserService.getUser();
    const accessToken = TokenService.getAccessToken();
    if (user && accessToken) {
      set({
        user,
        accessToken,
        isAuthenticated: true,
      });
      return;
    }

    set({
      user: null,
      accessToken: null,
      isAuthenticated: false,
    });
  },
}));
