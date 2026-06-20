import axios from 'axios';
import { useToastStore } from '../stores/toast.js';

/**
 * Cliente Axios central.
 * - Injeta o Bearer token (se existir).
 * - Trata erros globalmente e dispara toasts.
 * - Tenta renovar o token automaticamente em respostas 401.
 */
export const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL || 'http://localhost:4000'}/api`,
  withCredentials: true,
});

const TOKEN_KEY = 'td_access_token';
const REFRESH_KEY = 'td_refresh_token';

export const tokenStore = {
  get access() {
    return localStorage.getItem(TOKEN_KEY);
  },
  get refresh() {
    return localStorage.getItem(REFRESH_KEY);
  },
  set({ accessToken, refreshToken }) {
    if (accessToken) localStorage.setItem(TOKEN_KEY, accessToken);
    if (refreshToken) localStorage.setItem(REFRESH_KEY, refreshToken);
  },
  clear() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_KEY);
  },
};

api.interceptors.request.use((config) => {
  const token = tokenStore.access;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

let isRefreshing = false;

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const toast = useToastStore();
    const original = error.config;
    const status = error.response?.status;
    const payload = error.response?.data;

    // Tenta renovar o access token uma vez.
    if (status === 401 && !original._retry && tokenStore.refresh && !original.url.includes('/auth/')) {
      original._retry = true;
      if (!isRefreshing) {
        isRefreshing = true;
        try {
          const { data } = await api.post('/auth/refresh', { refreshToken: tokenStore.refresh });
          tokenStore.set(data.data);
        } catch {
          tokenStore.clear();
        } finally {
          isRefreshing = false;
        }
      }
      if (tokenStore.access) {
        original.headers.Authorization = `Bearer ${tokenStore.access}`;
        return api(original);
      }
    }

    const message = payload?.message || error.message || 'Erro de comunicação com o servidor';
    toast.error(message);
    return Promise.reject(error);
  },
);
