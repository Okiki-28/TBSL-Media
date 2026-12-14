import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { SECTION_IDS, TOPIC_IDS } from './data/site';

// One Markdown file in src/content/posts/ = one post. The file name becomes the URL.
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(220),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      author: z.string().default('TBSL Media'),
      section: z.enum(SECTION_IDS),
      topics: z.array(z.enum(TOPIC_IDS)).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      /** link to where the photo came from, shown under it */
      coverCredit: z.url().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

export const collections = { posts };
