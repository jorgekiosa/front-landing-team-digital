<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { RouterLink } from 'vue-router';

const scrolled = ref(false);
const open = ref(false);
const onScroll = () => (scrolled.value = window.scrollY > 40);
onMounted(() => window.addEventListener('scroll', onScroll));
onUnmounted(() => window.removeEventListener('scroll', onScroll));

const links = [
  { label: 'Sobre', hash: '#sobre' },
  { label: 'Equipa', hash: '#equipa' },
  { label: 'Serviços', hash: '#servicos' },
  { label: 'Portfólio', hash: '#portfolio' },
  { label: 'Showreel', hash: '#showreel' },
  { label: 'Contacto', hash: '#contacto' },
];
</script>

<template>
  <header
    :class="[
      'fixed top-0 inset-x-0 z-50 transition-all duration-500',
      scrolled ? 'bg-ink-900/90 backdrop-blur border-b border-ink-700 py-3' : 'py-6',
    ]"
  >
    <nav class="container-page flex items-center justify-between">
      <RouterLink to="/" class="flex items-center gap-3">
        <img src="/logo.png" alt="Team Digital" class="h-9 w-auto" />
        <span class="font-display text-2xl tracking-[0.2em] hidden sm:inline">TEAM DIGITAL</span>
      </RouterLink>

      <div class="hidden md:flex items-center gap-8 text-sm">
        <a v-for="l in links" :key="l.hash" :href="`/${l.hash}`" class="hover:text-gold transition">{{ l.label }}</a>
        <RouterLink to="/cliente" class="btn-ghost py-2 px-4 text-xs">Área de Cliente</RouterLink>
      </div>

      <button class="md:hidden text-2xl" @click="open = !open" aria-label="Menu">☰</button>
    </nav>

    <Transition name="slide">
      <div v-if="open" class="md:hidden container-page mt-4 flex flex-col gap-3 pb-4">
        <a v-for="l in links" :key="l.hash" :href="`/${l.hash}`" @click="open = false" class="py-1">{{ l.label }}</a>
        <RouterLink to="/cliente" class="btn-ghost py-2 text-xs">Área de Cliente</RouterLink>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}
.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
