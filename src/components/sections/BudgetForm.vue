<script setup>
import { ref } from 'vue';
import { api } from '../../lib/api.js';
import { useToastStore } from '../../stores/toast.js';

const toast = useToastStore();
const form = ref({ name: '', email: '', phone: '', service: 'Filme', message: '' });
const briefing = ref(null);
const submitting = ref(false);

const services = ['Filme', 'Vídeo Institucional', 'Spot Publicitário', 'Conteúdo Visual', 'Outro'];

function onFile(e) {
  briefing.value = e.target.files[0] || null;
}

async function submit() {
  submitting.value = true;
  try {
    const fd = new FormData();
    Object.entries(form.value).forEach(([k, v]) => fd.append(k, v));
    if (briefing.value) fd.append('briefing', briefing.value);
    await api.post('/budgets', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
    toast.success('Pedido enviado! Entraremos em contacto em breve.');
    form.value = { name: '', email: '', phone: '', service: 'Filme', message: '' };
    briefing.value = null;
  } catch {
    /* notificado pelo interceptor */
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <section id="orcamento" class="section bg-ink-950">
    <div class="container-page grid gap-12 lg:grid-cols-2">
      <div>
        <p class="eyebrow">Orçamento</p>
        <h2 class="heading">Conte-nos<br />o seu projeto.</h2>
        <p class="mt-6 text-ink-600">
          Preencha o formulário com os detalhes da sua ideia. Pode anexar um briefing — quanto mais soubermos,
          melhor a proposta.
        </p>
      </div>

      <form @submit.prevent="submit" class="space-y-4">
        <div class="grid gap-4 sm:grid-cols-2">
          <input v-model="form.name" required placeholder="Nome" class="input" />
          <input v-model="form.email" type="email" required placeholder="Email" class="input" />
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
          <input v-model="form.phone" placeholder="Telefone" class="input" />
          <select v-model="form.service" class="input">
            <option v-for="s in services" :key="s">{{ s }}</option>
          </select>
        </div>
        <textarea v-model="form.message" required rows="4" placeholder="Descreva o projeto" class="input"></textarea>
        <label class="block text-sm text-ink-600">
          Briefing (opcional)
          <input type="file" @change="onFile" class="mt-1 block w-full text-xs" />
        </label>
        <button :disabled="submitting" class="btn-primary w-full">
          {{ submitting ? 'A enviar…' : 'Enviar pedido' }}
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
