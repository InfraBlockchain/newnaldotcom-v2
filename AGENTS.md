# AGENTS.md

Rules for coding agents working in this repository. Read [README.md](README.md) first, then the doc for the area you are changing ([docs/README.md](docs/README.md)).

## Before you finish

- `npm run check` passes: lint (zero warnings), the Korean glyph check, typecheck, build. CI runs the same steps; a change is not ready while CI is red.
- Visual changes: look at 1440, 390 and 320 px wide in English, Korean and Chinese, with no horizontal overflow and no console errors. Switch languages through the footer links once, since client navigation between the two root layouts is where hydration errors appear.
- Report what you verified and how. Performance claims need a measurement with its conditions (see docs/architecture.md, Performance).
- Close any browser and dev server you started.

## Copy

- All landing copy is in `content/landing.ts`, and the Personal Data Node page's in `content/node.ts` (its technical claims come from the paper in `public/docs`). Change English, Korean and Chinese together.
- The live newnal.com copy is approved by the Newnal team. Improve it in place; never rewrite approved lines wholesale. Add every new or changed line to "Awaiting team review" in docs/content.md.
- Brand spelling: **Newnal** (capital N), **aios** (always lowercase, written `{aios}` in copy), **Personal Data Node** (퍼스널 데이터 노드, 个人数据节点).
- Korean: `word-break: keep-all`, never justified text. Chinese: simplified characters, `zh-Hans`.
- Korean copy changed: run `npm run fonts` and commit `lib/fonts/pretendard-site.*`.
- Hero headline or page title changed: run `npm run og` (macOS, Google Chrome) and look at all three images before committing them.
- Substantial copy change: bump `CONTENT_UPDATED` in `lib/site.ts` (it is the sitemap `<lastmod>`). Never set it to the build time.
- Never invent facts, numbers, partners, sponsors or quotes, in copy or in structured data.

## Code

- Facts must be in the server HTML. Don't render a key fact (a number, a definition, a contact detail) only on the client; animate from the real value instead (see `CountUp`).
- Structured data and metadata read from `content/landing.ts` and `lib/site.ts`. Don't type a fact a second time.
- Fonts: never give `next/font` a generic `fallback` (`system-ui`, `sans-serif`): it lands inside the CSS variable ahead of Pretendard. Chinese must not use Pretendard.
- Accent: newnal.com's blue `#0A84FF` for dots, marks and dark sections; `#0067D6` for small blue text and under white text (white on `#0A84FF` is 3.65:1). Red is Stanford's only: the conference band uses Stanford Cardinal `#8C1515`, nowhere else. Small links get `.hit` for a 44 px touch area.
- Respect `prefers-reduced-motion` in any new animation.
- New media: photos as high-quality JPEG (`ffmpeg -q:v 2`), PNG only when transparency is needed; muted videos as H.264 without an audio track (`-an -crf 24 -movflags +faststart`). See docs/architecture.md, Performance.
- Keep the URLs: `/`, `/ko/`, `/zh/` with trailing slashes, PDFs under `/docs/`. They match the live site.
- `robots.txt` crawler choices belong to the owner: don't add or remove crawler rules unasked.
- Pin GitHub Actions to commit SHAs and Node to an exact version in CI. Keep `eslint-config-next` on the same version as `next`.

## Repo hygiene

- No per-agent config files (`CLAUDE.md`, `.claude/`, `.cursor/` and the like). Durable rules go in this file or README.md.
- Planning notes for finished work go to `docs/archive/`, not the repo root.
- No secrets in the repo or in `NEXT_PUBLIC_` variables; client build variables are public.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
