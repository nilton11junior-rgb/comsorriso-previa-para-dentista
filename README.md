# Comsorriso Dentistas 24h — site institucional

React + Vite, com componentes do [React Bits](https://reactbits.dev) (SplitText, ShinyText, SpotlightCard, CountUp, Magnet, ScrollVelocity, FadeContent, CardSwap, Waves), GSAP e Lenis (rolagem suave).

## Rodar
```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera a pasta dist/ para publicar (Netlify, Vercel, Hostinger...)
```

## Onde editar
- `src/data.js` — telefone, endereço, tratamentos, avaliações e passos da urgência
- `src/styles.css` — cores (variáveis no topo) e layout
- `src/components/Art.jsx` — logo, relógio 24h com o dente, cena noturna e mapa ilustrativo
- `src/components/reactbits/` — componentes do React Bits (licença MIT + Commons Clause, de David Haz)

## Antes de publicar
- Confirme a lista de tratamentos com a clínica.
- Se houver WhatsApp, adicione em `src/data.js` e nos botões.
- Fotos reais da equipe e da recepção podem entrar na seção "A clínica".
