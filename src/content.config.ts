import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORY_IDS, TAG_IDS } from './data/site';

// One Markdown file in src/content/posts/ = one post, published at /blog/<file-name>/.
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(220),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      author: z.string().default('TBSL Media'),
      /** the-beautiful-side | life-unfiltered | editorial */
      category: z.enum(CATEGORY_IDS),
      tags: z.array(z.enum(TAG_IDS)).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      /** link to where the photo came from, shown under it */
      coverCredit: z.url().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

export const collections = { posts };
