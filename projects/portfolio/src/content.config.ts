import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/work' }),
  schema: z.object({
    title: z.string(),
    storyTitle: z.string(),
    description: z.string(),
    image: z.string(),
    imageAlt: z.string(),
    topics: z.array(z.string()),
    liveUrl: z.url().optional(),
    sourceUrl: z.url().optional(),
    order: z.number()
  })
});

export const collections = { work };
