import { defineStore } from 'pinia';
import { api, tokenStore } from '../lib/api.js';
import { useToastStore } from './toast.js';

/**
 * Estado de autenticação partilhado (área de cliente).
 */
export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    loading: false,
    twoFactorRequired: false,
  }),
  getters: {
    isAuthenticated: (s) => Boolean(s.user),
  },
  actions: {
    async login(credentials) {
      const toast = useToastStore();
      this.loading = true;
      try {
        const { data } = await api.post('/auth/login', credentials);
        if (data.data?.twoFactorRequired) {
          this.twoFactorRequired = true;
          return { twoFactorRequired: true };
        }
        tokenStore.set(data.data);
        this.user = data.data.user;
        this.twoFactorRequired = false;
        toast.success('Sessão iniciada');
        return { success: true };
      } finally {
        this.loading = false;
      }
    },

    async register(payload) {
      const { data } = await api.post('/auth/register', payload);
      tokenStore.set(data.data);
      this.user = data.data.user;
      return data.data;
    },

    async fetchProfile() {
      if (!tokenStore.access) return null;
      try {
        const { data } = await api.get('/auth/me');
        this.user = data.data;
        return this.user;
      } catch {
        this.user = null;
        return null;
      }
    },

    async logout() {
      try {
        await api.post('/auth/logout', { refreshToken: tokenStore.refresh });
      } catch {
        /* ignora */
      }
      tokenStore.clear();
      this.user = null;
    },
  },
});
