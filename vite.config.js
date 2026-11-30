import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build` gera o site normal (pasta dist/) para hospedar.
// `SINGLE=1 npm run build` gera um único index.html com tudo embutido.
export default defineConfig({
  base: './',
  plugins: [react(), ...(process.env.SINGLE ? [viteSingleFile()] : [])]
});
