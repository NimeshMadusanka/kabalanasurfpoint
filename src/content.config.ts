import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: z.string().default('Kabalana Surf Point'),
    tags: z.array(z.string()).default([]),
    /** Slug from src/data/photos.ts */
    image: z.string().default('midigama-sunset'),
  }),
});

export const collections = { blog };
