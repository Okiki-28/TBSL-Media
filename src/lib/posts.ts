import { getCollection, type CollectionEntry } from 'astro:content';
import type { SectionId, TopicId } from '../data/site';

export type Post = CollectionEntry<'posts'>;

/** Published posts, newest first. Drafts show in `npm run dev` only. */
export async function getPosts(filter: (p: Post) => boolean = () => true) {
  const posts = await getCollection('posts', (p) => (import.meta.env.PROD ? !p.data.draft : true));
  return posts.filter(filter).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const bySection = (section: SectionId) => (p: Post) => p.data.section === section;
export const byTopic = (topic: TopicId) => (p: Post) => p.data.topics.includes(topic);

export const postUrl = (p: Post) => `/${p.data.section}/${p.id}/`;

export function readingTime(p: Post) {
  const words = (p.body ?? '').trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Posts sharing the most topics with `post`, then same section, then newest. */
export async function getRelated(post: Post, count = 3) {
  const others = await getPosts((p) => p.id !== post.id);
  const score = (p: Post) =>
    p.data.topics.filter((t) => post.data.topics.includes(t)).length * 2 +
    (p.data.section === post.data.section ? 1 : 0);
  return others
    .map((p) => ({ p, s: score(p) }))
    .sort((a, b) => b.s - a.s || b.p.data.date.valueOf() - a.p.data.date.valueOf())
    .slice(0, count)
    .map(({ p }) => p);
}
