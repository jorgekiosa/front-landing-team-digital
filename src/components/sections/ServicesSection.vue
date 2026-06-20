<script setup>
const services = [
  { icon: '🎬', title: 'Filmes', desc: 'Curtas, documentários e produções de ficção com qualidade de cinema.' },
  { icon: '🏢', title: 'Vídeos Institucionais', desc: 'Conteúdo corporativo que comunica a identidade da sua marca.' },
  { icon: '📺', title: 'Spots Publicitários', desc: 'Anúncios criativos para TV e plataformas digitais.' },
  { icon: '📸', title: 'Conteúdo Visual', desc: 'Fotografia, motion graphics e conteúdo para redes sociais.' },
];
</script>

<template>
  <section id="servicos" class="section bg-ink-950">
    <div class="container-page">
      <p class="eyebrow">Serviços</p>
      <h2 class="heading">O que fazemos.</h2>
      <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="s in services"
          :key="s.title"
          class="group border border-ink-700 rounded-lg p-8 hover:bg-ink-800 hover:border-gold transition duration-300"
        >
          <div class="text-4xl mb-4">{{ s.icon }}</div>
          <h3 class="font-display text-2xl tracking-wide">{{ s.title }}</h3>
          <p class="mt-3 text-sm text-ink-600 group-hover:text-bone transition">{{ s.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
