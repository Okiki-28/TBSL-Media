import { getCollection, type CollectionEntry } from 'astro:content';
import type { CategoryId, TagId } from '../data/site';

export type Post = CollectionEntry<'posts'>;

/** Published posts, newest first. Drafts show in `npm run dev` only. */
export async function getPosts(filter: (p: Post) => boolean = () => true) {
  const posts = await getCollection('posts', (p) => (import.meta.env.PROD ? !p.data.draft : true));
  return posts.filter(filter).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Posts in a category, or carrying a tag. */
export const byTag = (id: CategoryId | TagId) => (p: Post) =>
  p.data.category === id || (p.data.tags as string[]).includes(id);

export const postUrl = (p: Post) => `/blog/${p.id}/`;
export const tagUrl = (id: string) => `/blog/tag/${id}/`;

export function readingTime(p: Post) {
  const words = (p.body ?? '').trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Posts sharing the most tags with `post`, then the same category, then newest. */
export async function getRelated(post: Post, count = 3) {
  const others = await getPosts((p) => p.id !== post.id);
  const score = (p: Post) =>
    p.data.tags.filter((t) => post.data.tags.includes(t)).length * 2 +
    (p.data.category === post.data.category ? 1 : 0);
  return others
    .map((p) => ({ p, s: score(p) }))
    .sort((a, b) => b.s - a.s || b.p.data.date.valueOf() - a.p.data.date.valueOf())
    .slice(0, count)
    .map(({ p }) => p);
}
