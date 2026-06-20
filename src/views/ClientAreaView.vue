<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import { useRouter } from 'vue-router';
import { api } from '../lib/api.js';
import { getSocket, disconnectSocket } from '../lib/socket.js';
import { useAuthStore } from '../stores/auth.js';
import { useToastStore } from '../stores/toast.js';

const auth = useAuthStore();
const toast = useToastStore();
const router = useRouter();

const tab = ref('budgets');
const budgets = ref([]);
const conversation = ref(null);
const messages = ref([]);
const draft = ref('');
const messagesEnd = ref(null);
let socket = null;

const statusLabel = {
  PENDING: 'Pendente',
  IN_REVIEW: 'Em análise',
  ANSWERED: 'Respondido',
  CLOSED: 'Fechado',
};

async function loadBudgets() {
  const { data } = await api.get('/budgets/mine');
  budgets.value = data.data;
}

async function ensureConversation() {
  const { data } = await api.get('/chat/conversations');
  conversation.value = data.data[0] || (await api.post('/chat/conversations', { subject: 'Suporte' })).data.data;
  const res = await api.get(`/chat/conversations/${conversation.value.id}/messages`, { params: { pageSize: 100 } });
  messages.value = res.data.data;
  socket?.emit('chat:join', conversation.value.id);
  scrollDown();
}

async function send() {
  if (!draft.value.trim() || !conversation.value) return;
  await api.post(`/chat/conversations/${conversation.value.id}/messages`, { body: draft.value });
  draft.value = '';
}

function scrollDown() {
  nextTick(() => messagesEnd.value?.scrollIntoView({ behavior: 'smooth' }));
}

async function logout() {
  await auth.logout();
  disconnectSocket();
  router.push('/');
}

onMounted(async () => {
  await auth.fetchProfile();
  socket = getSocket();
  socket.on('chat:message', (msg) => {
    if (msg.conversationId === conversation.value?.id) {
      messages.value.push(msg);
      scrollDown();
    }
  });
  socket.on('chat:notify', () => toast.info('Nova mensagem da equipa'));
  socket.on('budget:update', loadBudgets);
  await Promise.all([loadBudgets(), ensureConversation()]);
});

onUnmounted(() => socket?.off('chat:message'));
</script>

<template>
  <section class="min-h-screen pt-28 pb-16">
    <div class="container-page">
      <div class="flex items-center justify-between mb-8">
        <div>
          <p class="eyebrow">Área de Cliente</p>
          <h1 class="heading text-4xl">Olá, {{ auth.user?.name }}</h1>
        </div>
        <button class="btn-ghost text-xs py-2" @click="logout">Terminar sessão</button>
      </div>

      <div class="flex gap-2 mb-6 border-b border-ink-700">
        <button
          :class="['px-4 py-3 text-sm', tab === 'budgets' ? 'text-gold border-b-2 border-gold' : 'text-ink-600']"
          @click="tab = 'budgets'"
        >
          Meus Orçamentos
        </button>
        <button
          :class="['px-4 py-3 text-sm', tab === 'chat' ? 'text-gold border-b-2 border-gold' : 'text-ink-600']"
          @click="tab = 'chat'"
        >
          Chat com a equipa
        </button>
      </div>

      <!-- Orçamentos -->
      <div v-show="tab === 'budgets'" class="space-y-3">
        <p v-if="!budgets.length" class="text-ink-600">Ainda não submeteu orçamentos.</p>
        <article
          v-for="b in budgets"
          :key="b.id"
          class="border border-ink-700 rounded-lg p-5 flex items-center justify-between"
        >
          <div>
            <p class="font-medium">{{ b.service }}</p>
            <p class="text-sm text-ink-600 line-clamp-1">{{ b.message }}</p>
          </div>
          <span class="text-xs uppercase tracking-widest text-gold">{{ statusLabel[b.status] }}</span>
        </article>
      </div>

      <!-- Chat -->
      <div v-show="tab === 'chat'" class="border border-ink-700 rounded-lg flex flex-col h-[60vh]">
        <div class="flex-1 overflow-y-auto p-5 space-y-3">
          <div
            v-for="m in messages"
            :key="m.id"
            :class="['max-w-[75%] rounded-lg px-4 py-2 text-sm', m.senderId === auth.user?.id ? 'ml-auto bg-gold text-ink-900' : 'bg-ink-800']"
          >
            {{ m.body }}
          </div>
          <div ref="messagesEnd"></div>
        </div>
        <form @submit.prevent="send" class="border-t border-ink-700 p-3 flex gap-2">
          <input
            v-model="draft"
            placeholder="Escreva uma mensagem…"
            class="flex-1 rounded-md bg-ink-800 border border-ink-700 px-4 py-2 focus:border-gold focus:outline-none"
          />
          <button class="btn-primary px-5">Enviar</button>
        </form>
      </div>
    </div>
  </section>
</template>
