import { io } from 'socket.io-client';
import { tokenStore } from './api.js';

let socket = null;

/**
 * Liga (lazy) ao servidor Socket.IO, autenticando com o access token.
 * Reutiliza a mesma ligação em toda a app.
 */
export function getSocket() {
  if (socket?.connected) return socket;
  socket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:4000', {
    auth: { token: tokenStore.access },
    autoConnect: true,
    // websocket primeiro, com fallback para polling (proxies/PaaS como o Render)
    transports: ['websocket', 'polling'],
  });
  return socket;
}

export function disconnectSocket() {
  socket?.disconnect();
  socket = null;
}
