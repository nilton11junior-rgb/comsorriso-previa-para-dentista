# Site modelo · clínica odontológica

Versão **sem a marca de nenhum cliente**. React + Vite, com componentes do React Bits, GSAP e Lenis.

## Adaptar para um cliente (uns 10 minutos)
1. Abra `src/data.js` e troque tudo o que está entre `[colchetes]` pelos dados reais do Google Maps do cliente:
   nome (hoje está só "Odontologia"), cidade, telefone, endereço, horário, tratamentos e avaliações.
2. Em `index.html`, troque o título e a descrição (também entre colchetes).
3. Nota e avaliações: se o cliente tiver, preencha `rating` e `reviews`. Se não, deixe `null` e essas partes somem sozinhas.
   Use só trechos **reais** de avaliações. Para esconder a seção inteira, deixe `REVIEWS = []`.
4. Cores: variáveis no topo de `src/styles.css`.
5. Foto do topo: troque `src/assets/hero-dente.webp` (qualquer imagem quadrada).

## Rodar e publicar
```bash
npm install
npm run dev      # ver no navegador
npm run build    # gera a pasta dist/ para publicar (Vercel, Netlify...)
```

Antes de enviar, confira se não sobrou nenhum `[colchete]` na página.
