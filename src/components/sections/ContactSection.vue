<script setup>
import { ref } from 'vue';
import { api } from '../../lib/api.js';
import { useToastStore } from '../../stores/toast.js';

const toast = useToastStore();
const form = ref({ name: '', email: '', subject: '', message: '' });
const submitting = ref(false);

async function submit() {
  submitting.value = true;
  try {
    await api.post('/public/contact', form.value);
    toast.success('Mensagem enviada. Obrigado pelo contacto!');
    form.value = { name: '', email: '', subject: '', message: '' };
  } catch {
    /* notificado pelo interceptor */
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <section id="contacto" class="section">
    <div class="container-page grid gap-12 lg:grid-cols-2">
      <div>
        <p class="eyebrow">Contacto</p>
        <h2 class="heading">Vamos<br />conversar.</h2>
        <div class="mt-6 space-y-2 text-ink-600">
          <p>📍 Luanda, Angola</p>
          <p>✉️ geral@teamdigital.ao</p>
          <p>📞 +244 900 000 000</p>
        </div>
        <!-- Substituir por embed real do mapa -->
        <div class="mt-6 aspect-video rounded-lg border border-ink-700 bg-ink-800 grid place-items-center text-ink-600">
          Mapa (Google Maps embed)
        </div>
      </div>

      <form @submit.prevent="submit" class="space-y-4">
        <input v-model="form.name" required placeholder="Nome" class="input" />
        <input v-model="form.email" type="email" required placeholder="Email" class="input" />
        <input v-model="form.subject" placeholder="Assunto" class="input" />
        <textarea v-model="form.message" required rows="5" placeholder="Mensagem" class="input"></textarea>
        <button :disabled="submitting" class="btn-primary w-full">
          {{ submitting ? 'A enviar…' : 'Enviar mensagem' }}
        </button>
      </form>
    </div>
  </section>
</template>

<style scoped>
.input {
  @apply w-full rounded-md bg-ink-800 border border-ink-700 px-4 py-3 text-bone placeholder-ink-600 focus:border-gold focus:outline-none transition;
}
</style>
