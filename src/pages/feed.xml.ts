import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../posts';

export async function GET({ site }: APIContext) {
  return rss({
    site: site!,
    title: 'Field Notes — Chad Bartels',
    description: 'Field notes on AI systems, MLOps, and engineering craft.',
    items: (await getPosts()).map(({ id, data }) => ({
      title: data.title, description: data.description,
      pubDate: data.date, link: `/posts/${id}/`,
    })),
  });
}
