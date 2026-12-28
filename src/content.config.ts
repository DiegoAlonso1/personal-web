import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blogCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().min(1, { error: 'El título es requerido' }),
    description: z.string().min(1, { error: 'La descripción es requerida' }),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.object({
      fullName: z.string(),
      avatar: z.string(),
    }),
    image: z.string(),
    ogImage: z.url().optional(),
    tags: z.array(z.string()).default([]),
    theme: z.enum([
      'tech',
      'personal-development',
      'tutorial',
      'thoughts',
      'other',
    ]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(true),
    readingTime: z.number().positive().optional(),
    difficulty: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
    series: z
      .object({
        name: z.string(),
        order: z.number().positive(),
      })
      .optional(),
    canonical: z.url().optional(),
    meta: z.record(z.string(), z.unknown()).optional(),
  }),
});

export const collections = {
  blog: blogCollection,
};
