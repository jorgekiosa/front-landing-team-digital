<script setup>
import { ref, computed } from 'vue';
import { useRoute, useRouter, RouterLink } from 'vue-router';
import { api } from '../lib/api.js';
import { useToastStore } from '../stores/toast.js';

const route = useRoute();
const router = useRouter();
const toast = useToastStore();

const token = computed(() => route.query.token);
const email = ref('');
const password = ref('');
const loading = ref(false);

async function requestReset() {
  loading.value = true;
  try {
    await api.post('/auth/forgot-password', { email: email.value });
    toast.success('Se o email existir, enviámos instruções.');
  } finally {
    loading.value = false;
  }
}

async function confirmReset() {
  loading.value = true;
  try {
    await api.post('/auth/reset-password', { token: token.value, password: password.value });
    toast.success('Password reposta. Pode iniciar sessão.');
    router.push('/login');
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <section class="min-h-screen grid place-items-center pt-24 pb-12">
    <div class="container-page max-w-md w-full">
      <h1 class="heading text-center text-4xl mb-8">Recuperar password</h1>

      <!-- Sem token: pedir email -->
      <form v-if="!token" @submit.prevent="requestReset" class="space-y-4">
        <input v-model="email" type="email" required placeholder="O seu email" class="input" />
        <button :disabled="loading" class="btn-primary w-full">Enviar instruções</button>
      </form>

      <!-- Com token: definir nova password -->
      <form v-else @submit.prevent="confirmReset" class="space-y-4">
        <input v-model="password" type="password" required minlength="8" placeholder="Nova password" class="input" />
        <button :disabled="loading" class="btn-primary w-full">Definir nova password</button>
      </form>

      <div class="mt-4 text-center text-sm">
        <RouterLink to="/login" class="hover:text-gold">Voltar ao login</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.input {
  @apply w-full rounded-md bg-ink-800 border border-ink-700 px-4 py-3 text-bone placeholder-ink-600 focus:border-gold focus:outline-none transition;
}
</style>
