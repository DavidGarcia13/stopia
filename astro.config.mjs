// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// PROVISÓRIO: publicado em https://davidgarcia13.github.io/stopia/
// Quando o domínio próprio estiver configurado (public/CNAME), troque para:
//   site: 'https://stopia.com.br'  (seu domínio)   e   base: '/'
export default defineConfig({
  site: 'https://davidgarcia13.github.io',
  base: '/stopia',
  integrations: [sitemap()],
});
