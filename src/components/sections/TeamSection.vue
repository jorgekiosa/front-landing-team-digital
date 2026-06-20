<script setup>
import { ref, onMounted } from 'vue';
import { api } from '../../lib/api.js';

const members = ref([]);
const loading = ref(true);

onMounted(async () => {
  try {
    const { data } = await api.get('/public/team');
    members.value = data.data;
  } catch {
    /* erro já notificado pelo interceptor */
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <section id="equipa" class="section">
    <div class="container-page">
      <p class="eyebrow">Nossa Equipa</p>
      <h2 class="heading">Os rostos da Team Digital.</h2>

      <p v-if="loading" class="mt-10 text-ink-600">A carregar equipa…</p>
      <p v-else-if="!members.length" class="mt-10 text-ink-600">Em breve apresentamos a nossa equipa.</p>

      <div v-else class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <figure v-for="m in members" :key="m.id" class="group relative overflow-hidden rounded-lg bg-ink-800">
          <img
            :src="m.photoUrl || '/media/avatar-placeholder.jpg'"
            :alt="m.name"
            class="aspect-[3/4] w-full object-cover grayscale group-hover:grayscale-0 transition duration-500"
          />
          <figcaption class="absolute bottom-0 inset-x-0 bg-gradient-to-t from-ink-950 to-transparent p-4">
            <p class="font-display text-xl tracking-wide">{{ m.name }}</p>
            <p class="text-xs text-gold uppercase tracking-widest">{{ m.role }}</p>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
