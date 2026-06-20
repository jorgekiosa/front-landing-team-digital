<script setup>
import { ref } from 'vue';
import { useRouter, useRoute, RouterLink } from 'vue-router';
import { useAuthStore } from '../stores/auth.js';

const auth = useAuthStore();
const router = useRouter();
const route = useRoute();

const form = ref({ email: '', password: '', totp: '' });

async function submit() {
  const result = await auth.login(form.value);
  if (result?.twoFactorRequired) return; // mostra campo TOTP
  if (result?.success) router.push(route.query.redirect || '/cliente');
}
</script>

<template>
  <section class="min-h-screen grid place-items-center pt-24 pb-12">
    <div class="container-page max-w-md w-full">
      <p class="eyebrow text-center">Área de Cliente</p>
      <h1 class="heading text-center text-4xl mb-8">Iniciar sessão</h1>

      <form @submit.prevent="submit" class="space-y-4">
        <input v-model="form.email" type="email" required placeholder="Email" class="input" />
        <input v-model="form.password" type="password" required placeholder="Password" class="input" />

        <input
          v-if="auth.twoFactorRequired"
          v-model="form.totp"
          placeholder="Código 2FA (6 dígitos)"
          class="input animate-fadeUp"
          maxlength="6"
        />

        <button :disabled="auth.loading" class="btn-primary w-full">
          {{ auth.loading ? 'A entrar…' : 'Entrar' }}
        </button>
      </form>

      <div class="mt-4 text-center text-sm text-ink-600">
        <RouterLink to="/reset-password" class="hover:text-gold">Esqueci a password</RouterLink>
        <span class="mx-2">·</span>
        <RouterLink to="/" class="hover:text-gold">Voltar ao site</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.input {
  @apply w-full rounded-md bg-ink-800 border border-ink-700 px-4 py-3 text-bone placeholder-ink-600 focus:border-gold focus:outline-none transition;
}
</style>
