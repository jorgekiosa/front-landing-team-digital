<script setup>
// Hero com reel em loop. Substituir o poster/vídeo por assets reais em /public/media.
// Os caminhos são *bound* (não atributos estáticos) para o Vite não os tentar
// resolver em build-time — apontam para a pasta public servida na raiz.
const reelVideo = '/media/showreel.mp4';
const reelPoster = '/media/hero-poster.jpg';
</script>

<template>
  <section class="relative h-screen min-h-[640px] flex items-center overflow-hidden cinema-vignette">
    <!-- Vídeo de fundo em loop (fallback: gradiente cinematográfico) -->
    <video
      class="absolute inset-0 h-full w-full object-cover opacity-60"
      autoplay
      muted
      loop
      playsinline
      :poster="reelPoster"
    >
      <source :src="reelVideo" type="video/mp4" />
    </video>
    <div class="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-900/40 to-transparent"></div>

    <div class="container-page relative z-10">
      <p class="eyebrow animate-fadeUp">Produção Audiovisual</p>
      <h1 class="heading text-5xl sm:text-8xl leading-none animate-fadeUp" style="animation-delay: 0.1s">
        Histórias<br />que se<br />vêem.
      </h1>
      <p class="mt-6 max-w-md text-ink-600 text-lg animate-fadeUp" style="animation-delay: 0.2s">
        Filmes, vídeos institucionais, spots publicitários e conteúdo visual com assinatura cinematográfica.
      </p>
      <div class="mt-8 flex gap-4 animate-fadeUp" style="animation-delay: 0.3s">
        <a href="#portfolio" class="btn-primary">Ver portfólio</a>
        <a href="#orcamento" class="btn-ghost">Pedir orçamento</a>
      </div>
    </div>

    <div class="absolute bottom-8 inset-x-0 flex justify-center text-ink-600 text-xs tracking-widest animate-bounce">
      ▼ SCROLL
    </div>
  </section>
</template>
