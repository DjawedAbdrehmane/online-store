import { create } from 'zustand';

/**
 * Auth Store — Zustand
 * Manages authentication state (prepared for backend integration)
 */
const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  login: (userData) => {
    set({
      user: userData,
      isAuthenticated: true,
      error: null,
    });
  },

  logout: () => {
    set({
      user: null,
      isAuthenticated: false,
      error: null,
    });
  },

  setUser: (user) => set({ user }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),

  clearError: () => set({ error: null }),
}));

export const selectUser = (state) => state.user;
export const selectIsAuthenticated = (state) => state.isAuthenticated;
export const selectAuthLoading = (state) => state.isLoading;
export const selectAuthError = (state) => state.error;

export default useAuthStore;
