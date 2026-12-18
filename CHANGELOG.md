# Changelog — chadbartels.com

## 2026-12-17 — Rebuild from approved mockup ("field notes" terminal design)

### Platform decision
The rebuild handoff recommended **Astro + MDX on Cloudflare Pages/Netlify**. This
repo is already a zero-build GitHub Pages site with `CNAME` → `chadbartels.com`,
so the site was rebuilt as **hand-written static HTML/CSS/JS** instead — the
handoff's own constraint allows "hand-write clean, dependency-light code" when no
theme system applies. With one published post, a build pipeline would add friction
without benefit. **Deploy = push this repo to GitHub Pages.** If the blog grows
into weekly publishing with demos/interactives, migrating to Astro or Next.js
later is straightforward (content is already plain HTML/Markdown-friendly prose).

### Content preserved (from the live site, crawled 2026-12-17)
- Landing copy: hero statement, both author paragraphs, footer bio, "© 2026 Chad
  Bartels. Built with care.", "Always building" status — all verbatim.
- **Restored a sentence the mockup had dropped**: "I've spent my career bouncing
  between writing code and leading the people who write it." (content-preservation
  constraint outranks mockup fidelity here).
- Full article at `/posts/n8n-slack-idea-agent/` — every section, the workflow
  diagram, the Claude prompt blocks, the JSON summary, the session-state table,
  the blockquote, and all lists, verbatim from the live post.
- **Live post URL preserved** (`/posts/n8n-slack-idea-agent/`). The mockup proposed
  `/posts/slack-idea-agent/`; not adopted, so inbound links keep working and no
  redirects are needed (see `REDIRECTS.md`).
- Real profile links replace the mockup's placeholders everywhere (nav, footer,
  JSON-LD `sameAs`, "next entry" row): GitHub → `https://github.com/chaddy81`,
  LinkedIn → `https://linkedin.com/in/chadbartels`.
- Post metadata unchanged: title, tag `ai`, date Jan 27, 2025, description.
- Article hero image self-hosted at `/assets/img/slack-idea-agent-hero.jpg`
  (1600×900, ~308 KB, was hot-linked from images.unsplash.com; re-fetched at the
  landscape crop the layout actually displays).

### Content flagged (stale / placeholder — intentionally NOT kept)
- The pre-rebuild `index.html` in this repo was a **stale template**: 6 fictional
  posts ("Retrieval That Doesn't Lie", "Latency Budgets for Humans", …) with dead
  `#` links and Unsplash hot-links. None of it existed on the live site. Removed.
- Dead nav/footer links from the old template (Blog, Projects, About, Contact,
  Subscribe, Email, RSS — all `href="#"`) removed. RSS is now real (`/feed.xml`,
  linked in every footer); **there is still no contact email anywhere on the site**
  — supply one if you want a Contact/Email link.
- Orphan files removed: `script.js` (empty), `style.css` (stub), `.gitmodules`
  (stale Hugo/ananke reference from an earlier era; no `themes/` dir exists).
  Backed up outside the repo before removal.
- The post is dated Jan 27, 2025 (~11 months before this rebuild) and the index
  shows "01 ARTICLE" + "[ next entry in progress ]" — kept as-is, but the
  single-post state is now very visible. Worth publishing the next field note.

### Design deltas from the mockup
- CSS/JS extracted from the single mockup file into shared `/assets/css/site.css`
  and `/assets/js/terminal.js` (identical palette/type scale; cacheable across the
  three pages). **Zero external dependencies** — the old site loaded Tailwind CDN,
  Google Fonts, and highlight.js (all render-blocking); the new site uses the
  mockup's system font stacks and nothing else.
- Terminal: `cat <id>` now prints the full description (mockup truncated it with
  "…"); numeric aliases accepted (`cat 1` → `01`); article count computed from the
  posts map instead of hardcoded.
- Added pages the mockup didn't cover, in the same design language: the article
  page (prose, code blocks, state table, author footer) and a `404.html`
  (GitHub Pages custom 404, `noindex`).
- Added: `robots.txt`, `sitemap.xml`, `feed.xml` (RSS), JSON-LD `Person` (home) +
  `BlogPosting` (article), OG/Twitter cards, mint-square favicon (inline SVG data
  URI), `theme-color`, `scroll-margin-top` so sticky-header anchors don't hide
  content, `prefers-reduced-motion` support.
- External social links open in a new tab (`target="_blank" rel="noopener"`),
  matching the live site's behavior.
- Footer gained an RSS link (old site had a dead one; mockup had none — the feed
  would otherwise be undiscoverable).
- **Fixed two nav layout bugs present in the mockup's CSS** (verified against the
  rendered geometry, then fixed): (1) the ≤600px full-width/even-distribution
  rules targeted `<ul class="nav">`, but the topbar's flex child is the wrapping
  `<nav>` element — the bar rendered at content width with dead space; (2) the
  "Read Posts →" CTA's `margin-left:auto` sat on the `<a>` inside a
  content-width `<li>`, so on desktop the CTA never reached the bar's right edge
  (~300px of dead space at 1280px). Now: items distribute edge-to-edge at ≤600px
  and the CTA pins to the right edge of the 1200px bar above it.

### Self-verification (2026-12-17, headless Chrome via puppeteer-core)
- All 3 pages (`/`, `/posts/n8n-slack-idea-agent/`, `/404.html`) load with **zero
  console errors, zero page errors, zero failed requests, zero 4xx/5xx responses**.
- No horizontal overflow at **390 / 834 / 1280 px**; exactly one `<h1>` per page;
  nav geometry fits at 390 px.
- All same-origin links/assets resolve (200); external GitHub/LinkedIn reachable.
- Terminal exercised end-to-end: `help`, `ls`, `cat 01`, `cat 1`, `cat 99`,
  `whoami`, unknown command, and quick-command buttons all behave.
- WCAG AA contrast: every text/surface pair in the palette passes (lowest: muted
  `#8b9bb4` on panel `#0f141b` at 6.55:1, needs 4.5:1).
- 43/43 assertions passed.

### Client must supply
- **Nothing required to deploy**: push this repo; `CNAME` is already set.
- Optional: a contact email (none exists on the site), a headshot/real imagery if
  you ever want it, confirmation that `github.com/chaddy81` and
  `linkedin.com/in/chadbartels` are the profiles you want public.
- **Heads-up**: this repo's local `.git` directory is empty/corrupt (`git status`
  fails — no HEAD/config/objects). If GitHub still has the history, re-clone from
  `github.com/chaddy81/chaddy81.github.io` rather than pushing this directory;
  otherwise `git init` + initial commit + push will start fresh.