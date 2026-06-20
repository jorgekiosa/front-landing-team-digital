# Team Digital — Landing Page

Site público (PWA). Vue 3 (Composition API + `<script setup>`) + Vite + Tailwind + Pinia + Vue Router.

## Arranque

```bash
cp .env.example .env
npm install
npm run dev      # http://localhost:5173
```

## Estrutura

```
src/
├── main.js
├── App.vue                 # shell: navbar + router-view + footer + toasts
├── style.css               # tema cinematográfico (Tailwind)
├── lib/
│   ├── api.js              # Axios + interceptors (token, refresh, toasts)
│   └── socket.js           # cliente Socket.IO (chat / notificações)
├── stores/                 # Pinia: auth, toast
├── router/                 # rotas + guards (requiresAuth)
├── views/                  # Home, Login, ResetPassword, ClientArea
└── components/
    ├── TheNavbar.vue / TheFooter.vue / ToastContainer.vue
    └── sections/           # Hero, About, Team, Services, Portfolio, Showreel, Budget, Newsletter, Contact
```

## Secções da landing

Hero (reel) · Sobre Nós · Nossa Equipa · Serviços · Portfólio (filtrável) ·
Showreel por categoria · Orçamento (com upload de briefing) · Newsletter · Contacto · Login.

As secções dinâmicas (Equipa, Portfólio, Showreel) consomem `/api/public/*`.

## PWA

Configurado via `vite-plugin-pwa` (manifest + service worker, `registerType: autoUpdate`),
com cache offline dos endpoints públicos. **Falta adicionar** os ícones reais em
`public/icons/` (192×192 e 512×512) e os media do hero em `public/media/`.

## Notas

- Toda a resposta/erro da API dispara um toast (via interceptor do Axios).
- Guards de rota protegem a Área de Cliente.
- Tema: fundo preto, paleta neutra + dourado discreto, animações suaves.
