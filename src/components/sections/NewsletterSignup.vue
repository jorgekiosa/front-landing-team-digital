<script setup>
import { ref } from 'vue';
import { api } from '../../lib/api.js';
import { useToastStore } from '../../stores/toast.js';

const toast = useToastStore();
const email = ref('');
const submitting = ref(false);

async function subscribe() {
  if (!email.value) return;
  submitting.value = true;
  try {
    await api.post('/newsletter/subscribe', { email: email.value });
    toast.success('Verifique o seu email para confirmar a subscrição.');
    email.value = '';
  } catch {
    /* notificado pelo interceptor */
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <div>
    <p class="eyebrow">Newsletter</p>
    <p class="text-sm text-ink-600 mb-3">Novidades, bastidores e lançamentos no seu email.</p>
    <form @submit.prevent="subscribe" class="flex gap-2">
      <input
        v-model="email"
        type="email"
        required
        placeholder="o-seu@email.com"
        class="flex-1 rounded-md bg-ink-800 border border-ink-700 px-3 py-2 text-sm focus:border-gold focus:outline-none"
      />
      <button :disabled="submitting" class="btn-primary px-4 py-2 text-sm">→</button>
    </form>
  </div>
</template>
