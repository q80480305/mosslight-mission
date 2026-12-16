import {defineConfig} from 'vite';
export default defineConfig({
  base: '/mosslight-mission/',
  preview: { allowedHosts: true },
  build: { rollupOptions: { output: { manualChunks: { phaser: ['phaser'] } } } },
});
