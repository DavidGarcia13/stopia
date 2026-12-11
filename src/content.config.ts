import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const CATEGORIAS = {
  emprego: 'Emprego',
  deepfake: 'Deepfake',
  desinformacao: 'Desinformação',
  privacidade: 'Privacidade',
  seguranca: 'Segurança',
  'meio-ambiente': 'Meio ambiente',
  direitos: 'Direitos autorais',
  outros: 'Outros',
} as const;

const noticias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/noticias' }),
  schema: z.object({
    titulo: z.string(),
    fonte: z.string(),
    url: z.string().url(),
    data: z.coerce.date(),
    categoria: z.enum(Object.keys(CATEGORIAS) as [keyof typeof CATEGORIAS, ...(keyof typeof CATEGORIAS)[]]),
    imagem: z.string().optional(),
    destaque: z.boolean().default(false),
    exemplo: z.boolean().default(false),
  }),
});

const perspectiva = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/perspectiva' }),
  schema: z.object({
    titulo: z.string(),
    descricao: z.string(),
    data: z.coerce.date(),
    autor: z.string().default('David Garcia'),
    capa: z.string().optional(),
    rascunho: z.boolean().default(false),
  }),
});

const podcast = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/podcast' }),
  schema: z.object({
    titulo: z.string(),
    numero: z.number(),
    data: z.coerce.date(),
    descricao: z.string(),
    duracao: z.string().optional(),
    // URL de embed do episódio (Spotify: https://open.spotify.com/embed/episode/ID)
    embed: z.string().url().optional(),
    links: z
      .object({
        spotify: z.string().url().optional(),
        apple: z.string().url().optional(),
        youtube: z.string().url().optional(),
      })
      .default({}),
    exemplo: z.boolean().default(false),
  }),
});

export const collections = { noticias, perspectiva, podcast };
