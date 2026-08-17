// astro.config.mjs
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://madhavbaugvimannagar.online',
  base: '/', // Updated to root directory for custom domain
  vite: {
    plugins: [tailwindcss()]
  }
});