import { defineConfig } from 'vite';

export default defineConfig({
  // Capacitor da, web sunucusu da siteyi kök adresten verir; /m/{id} gibi derin adreslerde dosyalar bozulmasın diye '/'
  base: '/',
  server: { host: true, port: 5173 },
  // wasm dosyasını kendi adresiyle bulabilsin diye önceden paketlenmez
  optimizeDeps: { exclude: ['@jsquash/webp'] },
  worker: { format: 'es' },
  build: {
    target: 'es2020',
    outDir: 'dist',
    chunkSizeWarningLimit: 900, // motor ~660 KB'lık tek parça; yalnız müze açılınca indirilir
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'three';
          if (id.includes('src/museum/engine/engine.js')) return 'engine';
          if (id.includes('@supabase')) return 'supabase';
        },
      },
    },
  },
});
