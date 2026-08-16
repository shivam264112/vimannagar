// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://shivam264112.github.io',
  base: '/vimannagar/',
  vite: {
    plugins: [tailwindcss()]
  }
});