import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const mediaKind = z.enum(['video', 'image']);

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    year: z.number(),
    summary: z.string(),
    tags: z.array(z.string()),
    media: mediaKind,
    order: z.number(),
  }),
});

const clips = defineCollection({
  loader: file('src/content/clips.json'),
  schema: z.object({
    title: z.string(),
    kind: z.string(),
    duration: z.string(),
    order: z.number(),
  }),
});

export const collections = { projects, clips };
