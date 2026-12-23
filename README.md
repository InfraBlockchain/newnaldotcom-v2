# newnal.com

The website of Newnal Inc., the AI device foundry behind the AI operating system **aios**. A landing page in three languages explains the Personal Data Node, the three ways a company can build with aios, proof at national scale, the 2026 Stanford conference and how to start a partnership. A second page, `personal-data-node/`, explains the node for the security, legal and IT people who approve it.

| Language | URL | Source |
|---|---|---|
| English | `/` | `app/(en)/page.tsx` |
| Korean | `/ko/` | `app/(intl)/[locale]/page.tsx` |
| Simplified Chinese | `/zh/` | `app/(intl)/[locale]/page.tsx` |

All three render the same components from one copy file, `content/landing.ts`. The node page sits under each (`/personal-data-node/`, `/ko/personal-data-node/`, `/zh/personal-data-node/`), with its copy in `content/node.ts`.

> **Production status.** newnal.com is still served from a separate static page (Route 53 → CloudFront → S3), not from this repository. This repo deploys Vercel previews only. Moving production here is a separate, approved step: see [docs/deploy.md](docs/deploy.md).

## Quick start

Requires Node 22.12 or later (CI uses 24.22.1).

```sh
npm ci
npm run dev        # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload. Review mode is on by default (see below). |
| `npm run build` / `npm start` | Production build and server. |
| `npm run lint` | ESLint, zero warnings allowed. |
| `npm run typecheck` | Generates Next's route types, then runs `tsc`. |
| `npm run fonts` | Rebuilds the Korean font subset after Korean copy changes. |
| `npm run og` | Re-renders the share images (`public/n/images/og-{en,ko,zh}.png`) with Google Chrome after the hero headline or page title changes. |
| `npm run check` | Everything CI runs: lint, Korean glyph check, typecheck, build. Run it before every push. |

CI (`.github/workflows/check.yml`) runs the same steps on every pull request and on pushes to `main`.

## Editing copy

Every word on the landing page lives in `content/landing.ts`, one object per language (`en`, `ko`, `zh`) with the same shape, so TypeScript flags a key missing from any language.

- Write `{aios}` for the product name: it renders in the dot-matrix face. `**bold**` marks emphasis.
- The live newnal.com copy is approved by the Newnal team. Improve it in place; do not rewrite it. New lines need team review: [docs/content.md](docs/content.md) lists them.
- After changing Korean text, run `npm run fonts`. CI fails if the copy uses a Hangul syllable the font subset lacks.
- After changing the hero headline or a page title, run `npm run og` to re-render the share images. Render on macOS so Chinese is set in PingFang SC.
- After a substantial copy change, set `CONTENT_UPDATED` in `lib/site.ts`. It becomes `<lastmod>` in the sitemap.

## Review mode

For precise design feedback, review mode outlines every section and sub-block with its anchor id and adds a scroll-spy rail on the right. The address bar follows the section in view, and clicking a label copies its `#id`.

- On by default in `npm run dev`; add `?review` to any URL in a production build.
- `Shift+R` turns review mode on or off, and the browser remembers the choice (localStorage `review`).
- `R` shows or hides the labels while review mode is on.

## Project layout

```
app/(en)/            English root layout and page
app/(intl)/[locale]/ Korean and Chinese root layout and page
app/sitemap.ts       sitemap.xml with hreflang alternates
app/robots.ts        robots.txt (mirrors the live rules)
components/dots/     landing page sections and effects
components/ui/       shadcn/ui primitives (radix-nova)
content/landing.ts   all landing copy, three languages
content/node.ts      Personal Data Node page copy, three languages
lib/site.ts          public origin, hreflang map, CONTENT_UPDATED
lib/fonts.ts         Geist, Geist Pixel Circle, Pretendard subset
lib/structured-data.ts JSON-LD built from the copy
scripts/             font subsetting, share-image rendering
public/docs/         the downloadable PDFs (paths match the live site)
public/n/            images, videos and speaker portraits for the landing page
docs/                design system, architecture, content and deploy notes
```

## Documentation

- [docs/architecture.md](docs/architecture.md): routing, languages, fonts, SEO and structured data, performance, verification.
- [docs/design/system.md](docs/design/system.md): the dot visual system, type, colour, tone and motion.
- [docs/content.md](docs/content.md): copy rules, translation notes and copy awaiting team review.
- [docs/deploy.md](docs/deploy.md): previews, the production cutover checklist and search-engine setup.
- [docs/archive/](docs/archive/): planning documents for the earlier v2 pages (July 2026, Korean).

Agents working in this repo: read [AGENTS.md](AGENTS.md).
