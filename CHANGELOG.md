# Field Notes — December 18, 2026

- Rebuilt with Astro and MDX. GitHub Pages continues to serve chadbartels.com.
  The workflow builds on Node 24 and publishes only the static output in dist/.
- Preserved both public URLs, the introduction, social profiles, article text,
  prompts, state table, cover image, publication date, RSS URL and sitemap URL.
- Kept the dark grid, mint accent and terminal. Added a wireframe illustration,
  locally served Barlow Condensed headings, proportional article text, command
  history and a clear command. The index works without JavaScript.
- The only published post is dated January 27, 2025. Replaced the unconfirmed
  “next entry in progress” message with RSS and GitHub links. The author should
  confirm whether the role and Currently section are still accurate.
- No new credentials, images or DNS changes are needed for the existing Pages setup.

## Publishing

Use Node 24 (nvm use), then npm ci and npm run dev. Add an MDX file under
src/content/posts/, using the existing entry as a frontmatter example. The
filename determines the URL. The index, terminal, RSS and sitemap update on build.
Run npm run build and npm run preview to check the production output.
