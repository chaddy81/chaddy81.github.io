import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://chadbartels.com',
  integrations: [mdx({ gfm: true, smartypants: false })],
  markdown: { syntaxHighlight: false },
  build: { assets: 'assets' },
});
