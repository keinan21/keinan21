import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  // Indonesian posts at `blog/<slug>.md`, English translations at `blog/en/<slug>.md`.
  // Matching filenames are treated as the same article in two languages (hreflang pairs).
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** Standfirst shown under the title; optional. */
    dek: z.string().optional(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    lang: z.enum(['id', 'en']).default('id'),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
