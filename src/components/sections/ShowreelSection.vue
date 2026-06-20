<script setup>
import { ref, onMounted } from 'vue';
import { api } from '../../lib/api.js';

const groups = ref([]);
const loading = ref(true);

onMounted(async () => {
  try {
    const { data } = await api.get('/public/showreel');
    groups.value = data.data;
  } catch {
    /* notificado pelo interceptor */
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <section id="showreel" class="section">
    <div class="container-page">
      <p class="eyebrow">Showreel por Categoria</p>
      <h2 class="heading">Institucional · Backstage · Clipes · Fotografia</h2>

      <p v-if="loading" class="mt-10 text-ink-600">A carregar showreel…</p>
      <p v-else-if="!groups.length" class="mt-10 text-ink-600">Conteúdo em preparação.</p>

      <div v-else class="mt-12 space-y-14">
        <div v-for="g in groups" :key="g.id">
          <h3 class="font-display text-3xl tracking-wide text-gold mb-5">{{ g.name }}</h3>
          <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div
              v-for="m in g.media"
              :key="m.id"
              class="aspect-square overflow-hidden rounded-lg bg-ink-800 cinema-vignette relative"
            >
              <video v-if="m.type === 'VIDEO'" class="h-full w-full object-cover" :src="m.url" muted loop playsinline @mouseover="(e) => e.target.play()" @mouseleave="(e) => e.target.pause()" />
              <img v-else :src="m.url" :alt="m.title || g.name" class="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
