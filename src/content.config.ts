import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { BLOG_CATEGORY_IDS } from './data/blogCategories';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('Echipa Detecție Apă'),
    draft: z.boolean().default(false),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    category: z.enum(BLOG_CATEGORY_IDS),
  }),
});

// Pagini de zonă (/zone/<slug>/): conținut local pe județ, randat de src/pages/zone/[slug].astro.
const zone = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/zone' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
  }),
});

export const collections = { blog, zone };
