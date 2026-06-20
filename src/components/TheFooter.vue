<script setup>
import NewsletterSignup from './sections/NewsletterSignup.vue';
const year = 2026;
</script>

<template>
  <footer class="border-t border-ink-700 bg-ink-950">
    <div class="container-page py-14 grid gap-10 md:grid-cols-3">
      <div>
        <div class="flex items-center gap-3">
          <img src="/logo.png" alt="Team Digital" class="h-10 w-auto" />
          <p class="font-display text-2xl tracking-[0.2em]">TEAM DIGITAL</p>
        </div>
        <p class="mt-3 text-sm text-ink-600 max-w-xs">
          Estúdio de produção audiovisual — filmes, vídeos institucionais, spots e conteúdo visual.
        </p>
      </div>

      <div class="text-sm space-y-2">
        <p class="eyebrow">Contacto</p>
        <p>geral@teamdigital.ao</p>
        <p>Luanda, Angola</p>
        <div class="flex gap-4 mt-3 text-ink-600">
          <a href="#" class="hover:text-gold">Instagram</a>
          <a href="#" class="hover:text-gold">YouTube</a>
          <a href="#" class="hover:text-gold">LinkedIn</a>
        </div>
      </div>

      <NewsletterSignup />
    </div>
    <div class="border-t border-ink-800 py-5 text-center text-xs text-ink-600">
      © {{ year }} Team Digital. Todos os direitos reservados.
    </div>
  </footer>
</template>
