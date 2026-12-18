import type { APIContext } from 'astro';
import { getPosts } from '../posts';

export async function GET({ site }: APIContext) {
  const paths = ['/', ...(await getPosts()).map(post => `/posts/${post.id}/`)];
  const entries = paths.map(path => `<url><loc>${new URL(path, site)}</loc></url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
}
