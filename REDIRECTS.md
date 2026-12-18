# Redirect map — chadbartels.com rebuild (2026-12-17)

GitHub Pages cannot emit server-side 301s, so the rebuild keeps **every inventoried
URL at its existing path**. No redirects are required and no inbound links break.

| Old URL (live, crawled 2026-12-17) | New URL | Status |
|---|---|---|
| `https://chadbartels.com/` | `https://chadbartels.com/` | 200 — rebuilt in place |
| `https://chadbartels.com/posts/n8n-slack-idea-agent/` | `https://chadbartels.com/posts/n8n-slack-idea-agent/` | 200 — path preserved |

## Notes

- The design mockup proposed `/posts/slack-idea-agent/` for the article. **Not
  adopted**: the live URL is `/posts/n8n-slack-idea-agent/` and inbound links
  (LinkedIn, GitHub, search engines) point there. Preserving the path means zero
  redirects and zero broken links.
- The handoff's alternative slug `/posts/building-a-slack-idea-agent-with-n8n-and-claude`
  was never live; nothing to redirect.
- Old-site dead anchors (`/#posts`-less `#` links in the previous template's nav
  and footer) are gone; nothing external linked to them.
- Any **future** URL change: GitHub Pages can't do true 301s, so either (a) leave a
  small HTML meta-refresh redirect page at the old path, or (b) move hosting to
  Cloudflare Pages / Netlify, where a `_redirects` file provides real 301s:
  ```
  # _redirects example (Cloudflare Pages / Netlify)
  /posts/old-slug/  /posts/new-slug/  301
  ```