import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { CATEGORIES, SITE, TAGS } from '../data/site';
import { getPosts, postUrl } from '../lib/posts';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: postUrl(p),
      author: p.data.author,
      categories: [CATEGORIES[p.data.category].label, ...p.data.tags.map((t) => TAGS[t])],
    })),
    customData: '<language>en-gb</language>',
  });
}
