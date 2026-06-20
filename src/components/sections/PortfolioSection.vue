<script setup>
import { ref, onMounted, computed } from 'vue';
import { api } from '../../lib/api.js';

const projects = ref([]);
const categories = ref([]);
const active = ref('todos');
const loading = ref(true);

const filtered = computed(() =>
  active.value === 'todos' ? projects.value : projects.value.filter((p) => p.category?.slug === active.value),
);

onMounted(async () => {
  try {
    const { data } = await api.get('/public/portfolio', { params: { pageSize: 24 } });
    projects.value = data.data;
    const slugs = new Map();
    for (const p of projects.value) if (p.category) slugs.set(p.category.slug, p.category.name);
    categories.value = [...slugs].map(([slug, name]) => ({ slug, name }));
  } catch {
    /* notificado pelo interceptor */
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <section id="portfolio" class="section bg-ink-950">
    <div class="container-page">
      <p class="eyebrow">Portfólio</p>
      <h2 class="heading">Trabalhos selecionados.</h2>

      <div v-if="categories.length" class="mt-8 flex flex-wrap gap-2">
        <button
          :class="['px-4 py-2 text-xs uppercase tracking-widest rounded-full border', active === 'todos' ? 'border-gold text-gold' : 'border-ink-700 text-ink-600 hover:text-bone']"
          @click="active = 'todos'"
        >
          Todos
        </button>
        <button
          v-for="c in categories"
          :key="c.slug"
          :class="['px-4 py-2 text-xs uppercase tracking-widest rounded-full border', active === c.slug ? 'border-gold text-gold' : 'border-ink-700 text-ink-600 hover:text-bone']"
          @click="active = c.slug"
        >
          {{ c.name }}
        </button>
      </div>

      <p v-if="loading" class="mt-10 text-ink-600">A carregar portfólio…</p>
      <p v-else-if="!projects.length" class="mt-10 text-ink-600">Portfólio em atualização.</p>

      <div v-else class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="p in filtered"
          :key="p.id"
          class="group relative aspect-video overflow-hidden rounded-lg bg-ink-800 cursor-pointer"
        >
          <img
            :src="p.coverUrl || '/media/project-placeholder.jpg'"
            :alt="p.title"
            class="h-full w-full object-cover transition duration-700 group-hover:scale-110"
          />
          <div class="absolute inset-0 bg-ink-950/40 group-hover:bg-ink-950/10 transition"></div>
          <div class="absolute bottom-0 p-5">
            <p class="font-display text-2xl tracking-wide">{{ p.title }}</p>
            <p v-if="p.category" class="text-xs text-gold uppercase tracking-widest">{{ p.category.name }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
