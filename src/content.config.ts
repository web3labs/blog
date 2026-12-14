import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import authors from './data/authors.json';

const posts = defineCollection({
  // The folder name is the URL: posts/my-post/index.md -> /my-post/
  loader: glob({ pattern: '*/index.md', base: './src/content/posts', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      author: z.string().refine((slug) => slug in authors, 'Unknown author: add them to src/data/authors.json'),
      cover: image(),
      draft: z.boolean().default(false),
      // Ghost's feed id. Keeps RSS readers from showing migrated posts as new; leave it off new posts.
      guid: z.string().optional(),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/pages', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) => z.object({ title: z.string(), description: z.string(), cover: image().optional() }),
});

export const collections = { posts, pages };
