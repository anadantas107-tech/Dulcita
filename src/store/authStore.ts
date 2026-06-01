import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { supabase } from '../lib/supabase';
import type { User } from '@supabase/supabase-js';

interface AuthState {
  user: User | null;
  loading: boolean;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signUp: (email: string, name: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error: string | null }>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      loading: false,
      setUser: (user) => set({ user }),
      setLoading: (loading) => set({ loading }),

      signIn: async (email, password) => {
        set({ loading: true });
        try {
          const { data, error } = await supabase.auth.signInWithPassword({ email, password });
          if (error) {
            set({ loading: false });
            return { error: error.message };
          }
          set({ user: data.user, loading: false });
          return { error: null };
        } catch {
          set({ loading: false });
          return { error: 'Erro inesperado. Tente novamente.' };
        }
      },

      signUp: async (email, name, password) => {
        set({ loading: true });
        try {
          const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: { data: { full_name: name } },
          });
          if (error) {
            set({ loading: false });
            return { error: error.message };
          }
          set({ user: data.user, loading: false });
          return { error: null };
        } catch {
          set({ loading: false });
          return { error: 'Erro inesperado. Tente novamente.' };
        }
      },

      signOut: async () => {
        await supabase.auth.signOut();
        set({ user: null });
      },

      resetPassword: async (email) => {
        try {
          const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/reset-password`,
          });
          if (error) return { error: error.message };
          return { error: null };
        } catch {
          return { error: 'Erro inesperado. Tente novamente.' };
        }
      },
    }),
    {
      name: 'dulcita-auth',
      partialize: (state) => ({ user: state.user }),
    }
  )
);
