import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../site';
import { link } from '../utils';

export async function GET(context) {
  const posts = await getCollection('perspectiva', (p) => !p.data.rascunho);
  const eps = await getCollection('podcast');
  const news = await getCollection('noticias');
  const items = [
    ...posts.map((p) => ({ title: `[Perspectiva] ${p.data.titulo}`, pubDate: p.data.data, description: p.data.descricao, link: link(`/perspectiva/${p.id}/`) })),
    ...eps.map((e) => ({ title: `[Podcast #${e.data.numero}] ${e.data.titulo}`, pubDate: e.data.data, description: e.data.descricao, link: link('/podcast/') })),
    ...news.map((n) => ({ title: `[Notícia] ${n.data.titulo}`, pubDate: n.data.data, description: `Fonte: ${n.data.fonte}`, link: n.data.url })),
  ].sort((a, b) => b.pubDate - a.pubDate);
  return rss({ title: SITE.nome, description: SITE.descricao, site: new URL(import.meta.env.BASE_URL, context.site).href, items, customData: '<language>pt-br</language>' });
}
