import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';


export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.jsx'],
            refresh: true,
        }),
        react(),
        tailwindcss(),
    ],
  server: {
        host: true,
        strictPort: true,
        https: true,  // <-- HTTPS activé
        port: 5173,    // port dev React
    },
    build: {
    sourcemap: true, // ou false si tu ne veux pas générer les maps
  }
});
