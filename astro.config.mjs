// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Publicado em https://stopia.com.br (GitHub Pages com domínio próprio — ver public/CNAME).
export default defineConfig({
  site: 'https://stopia.com.br',
  base: '/',
  integrations: [sitemap()],
});
