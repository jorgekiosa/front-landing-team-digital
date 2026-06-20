<script setup>
const pillars = [
  { title: 'Missão', text: 'Transformar ideias em narrativas visuais memoráveis e de alto impacto.' },
  { title: 'Visão', text: 'Ser a referência em produção audiovisual de excelência em Angola e além.' },
  { title: 'Valores', text: 'Criatividade, rigor técnico, compromisso e paixão por contar histórias.' },
];
</script>

<template>
  <section id="sobre" class="section">
    <div class="container-page grid gap-12 lg:grid-cols-2 items-center">
      <div>
        <p class="eyebrow">Sobre Nós</p>
        <h2 class="heading">O estúdio por trás<br />de cada frame.</h2>
        <p class="mt-6 text-ink-600 leading-relaxed">
          A Team Digital nasceu da paixão pela imagem em movimento. Combinamos direção criativa,
          tecnologia de ponta e uma equipa multidisciplinar para entregar produções que emocionam,
          comunicam e ficam na memória.
        </p>
      </div>
      <div class="grid gap-5">
        <div v-for="p in pillars" :key="p.title" class="border border-ink-700 rounded-lg p-6 hover:border-gold transition">
          <h3 class="font-display text-2xl tracking-wide text-gold">{{ p.title }}</h3>
          <p class="mt-2 text-ink-600">{{ p.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
