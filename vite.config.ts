import tailwindcss from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  worker: { format: 'es' },
  build: { target: 'es2022', chunkSizeWarningLimit: 10000 },
  // The scanner misses packages in workers, without this the page reloads on the first run
  optimizeDeps: { include: ['acorn', 'php-parser', 'typescript', 'ts-blank-space', 'sql.js/dist/sql-wasm.js'] },
});
