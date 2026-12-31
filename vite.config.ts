import tailwindcss from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  worker: { format: 'es' },
  build: { target: 'es2022', chunkSizeWarningLimit: 10000 },
  // Der Scanner findet Pakete in Workern nicht, ohne Eintrag lädt die Seite beim ersten Lauf neu
  optimizeDeps: { include: ['acorn', 'php-parser', 'typescript', 'ts-blank-space', 'sql.js/dist/sql-wasm.js', 'wasmoon'] },
});
