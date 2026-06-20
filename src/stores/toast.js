import { defineStore } from 'pinia';

let counter = 0;

/**
 * Store de notificações (toasts). Usado pelo interceptor do Axios para
 * mostrar feedback de TODA ação ou retorno da API.
 */
export const useToastStore = defineStore('toast', {
  state: () => ({ items: [] }),
  actions: {
    push({ type = 'info', message, timeout = 4000 }) {
      const id = ++counter;
      this.items.push({ id, type, message });
      if (timeout) setTimeout(() => this.dismiss(id), timeout);
    },
    success(message) {
      this.push({ type: 'success', message });
    },
    error(message) {
      this.push({ type: 'error', message, timeout: 6000 });
    },
    info(message) {
      this.push({ type: 'info', message });
    },
    dismiss(id) {
      this.items = this.items.filter((t) => t.id !== id);
    },
  },
});
