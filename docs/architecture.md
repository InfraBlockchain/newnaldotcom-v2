# Architecture

How the landing page is built, and why. Measurements carry their date and conditions; rerun them before quoting them.

## Routing and languages

- Two root layouts share one document shell (`components/dots/site-document.tsx`):
  - `app/(en)` serves `/`.
  - `app/(intl)/[locale]` serves `/ko/` and `/zh/`. Both are statically generated, and any other locale returns 404 (`dynamicParams = false`).
- `trailingSlash: true` keeps the live site's URLs, so `/ko` redirects (308) to `/ko/`.
- The earlier v2 pages (`/aios`, `/devices`, `/private-phone`) were removed with their assets; they never shipped, so nothing redirects them.
- Language tags:

  | Page | `<html lang>` | hreflang | `og:locale` |
  |---|---|---|---|
  | `/` | `en` | `en`, also `x-default` | `en_US` |
  | `/ko/` | `ko` | `ko` | `ko_KR` |
  | `/zh/` | `zh-Hans` | `zh-Hans` | `zh_CN` |

  The hreflang map lives in `lib/site.ts`. Every page carries a self-referencing canonical and lists all alternates.

## Content

`content/landing.ts` holds every visible string, with one object per language typed against the English one. Everything else reads it:
- the components under `components/dots/`;
- the page metadata (`siteMetadata`);
- the JSON-LD (`lib/structured-data.ts`).

The conference's machine-readable dates and venue (`conferenceEvent`), the speakers, the email address and the map link are exported constants in the same file. No fact is typed twice.

## Typography and fonts

| Family | Used for | Loading |
|---|---|---|
| Geist Sans (variable) | all Latin text | `next/font/local`, preloaded, `display: block` (the hero headline doesn't re-wrap when the font arrives) |
| Geist Pixel Circle | `aios`, big numbers | `next/font/local`, one cut only (the package ships five) |
| Pretendard (site subset) | Korean | `lib/fonts/pretendard-site.woff2`, 62 KB, every weight, only the Hangul the site uses. Built by `npm run fonts`; not preloaded. |
| Pretendard (dynamic subset) | Korean fallback | Loads only a syllable missing from the site subset. CI fails before that can ship. |
| PingFang SC, Microsoft YaHei, Noto Sans SC | Chinese | System fonts. Chinese skips Pretendard on purpose. |

Why Chinese skips Pretendard: Pretendard includes some Korean-form hanja (中) but no simplified characters (国, 数). A Chinese line would switch typeface glyph by glyph.

Never give `next/font` a generic `fallback` such as `system-ui`. Next writes the fallback list into the CSS variable, and `system-ui` would then draw Hangul before Pretendard is ever tried. The full stack lives in `app/globals.css` (`--font-sans`).

## Korean and Chinese line breaking

- **Korean:** `word-break: keep-all` (lines break between words only), `overflow-wrap: break-word` (a word is split only if it cannot fit at all) and `line-break: strict`. Never justified.
- **Chinese:** breaks between characters, with `line-break: strict`, so no line starts with closing punctuation.
- **Headings:** balanced (`text-wrap: balance`); paragraphs use `pretty`.
- **Animated headings** (`RevealWords` in `components/dots/reveal.tsx`):
  - Each word sits in its own span, and the tokenizer decides where a line may break.
  - Chinese is split into words with `Intl.Segmenter`. Closing punctuation and opening brackets stay attached to their word.
  - Text written without a space (`aios는`, `aios.`) stays in one unbreakable unit.
- **Stats:** a stat's number and suffix never separate (`4,300만+`). The number shrinks to fit its column instead, using container query units.

## SEO and answer engines

- **Every key fact is in the server HTML.**
  - Stats render their final value on the server. The count-up resets to zero only in the browser, and only while the number is off screen.
  - Headings hold one copy of their text, so crawlers read them once. Screen readers get the sentence from `aria-label`.
  - The hero reveal is pure CSS and does not wait for JavaScript.
- **Structured data:** one JSON-LD graph per page. It contains:
  - an `Organization` (legal name, logo, email, Seoul address, partnership contact);
  - a `WebSite` and a `WebPage` (with language);
  - the Stanford `Event` (dates with time zone, venue, speakers).

  There is no `sameAs`, because Newnal has no official profiles listed. Add them here when they exist.
- **Share images:** one per language (`public/n/images/og-{en,ko,zh}.png`, 1200 × 630), rendered by `scripts/og-image.mjs`. The script takes the hero headline and tagline from the copy, the official wordmark and the site's fonts, and draws a dot field with red Personal Data Nodes joined by a permitted-call line. The text stays inside the 2:1 crop X uses, and the headline is checked to read at a 400 px thumbnail.
- **`sitemap.xml`:** the three language URLs with alternates. `<lastmod>` is `CONTENT_UPDATED` from `lib/site.ts`, not the build time. Google trusts `lastmod` only while it stays accurate.
- **`robots.txt`:** allows everything except `/uploads/`, `/screenshots/` and `/sa/`, as the live file does. Crawler choices are the owner's: don't add AI-crawler blocks without asking.
- **Deliberately absent:** `llms.txt`, `ai.txt` and FAQ schema. No engine is documented to rank or cite by them.
- **Audit:** the `aeo` skill's audit script. On 21 Dec 2026, against a local production build, every search crawler user agent got 200 with the full text. The JSON-LD parsed on all three pages, each page had one H1, and there were no unnamed buttons or images without alt text.

## Performance

Measured 21 Dec 2026: production build served locally (no CDN), Chrome lab run, slow-phone profile (4× CPU slowdown, 1.6 Mbps, 150 ms RTT, 390×844 at 3×). These are lab numbers, not field data.

| Page | FCP | LCP | CLS | TBT | Fonts | Total |
|---|---|---|---|---|---|---|
| `/` | 1.08 s | 1.97 s | 0.002 | 199 ms | 159 KB | 718 KB |
| `/ko/` | 1.23 s | 2.07 s | 0.001 | 345 ms | 159 KB | 721 KB |
| `/zh/` | 1.18 s | 2.04 s | 0 | 281 ms | 170 KB | 733 KB |

The same English page at desktop settings: LCP about 0.2 s, CLS 0.006, TBT 0.

What keeps it there:
- the CSS-only hero reveal;
- one pixel-font cut;
- the Korean subset (it replaced dozens of dynamic-subset files, which took Korean TBT from about 1 s to 0.35 s);
- the aios shader loaded on demand (`next/dynamic`, no SSR);
- videos with `preload="none"`.

Media sources are encoded for their display size, measured against the original with SSIM (21 Dec 2026):
- **Device videos (8):** H.264, no audio track (the page plays them muted), `-crf 24 -preset slow -movflags +faststart`. 30 MB became 4.6 MB, SSIM 0.983–0.988.
- **Photos (19):** JPEG via ffmpeg, `-q:v 2 -pix_fmt yuvj420p`. 31 MB of PNG became 3.4 MB, SSIM 0.987 or higher. `next/image` still serves visitors resized WebP/AVIF; the source only needs to be high quality, not lossless.
- PNG is for images with transparency (the partner logos), not photographs.

## Accessibility

- Touch targets: the `.hit` utility gives small links a 44 px hit area without moving the layout.
- White text on the accent uses `#0067D6` (5.4:1). newnal.com's blue `#0A84FF` is 3.65:1 under white and 3.31:1 on paper, so it is kept for dots, marks and the dark sections (5.3:1).
- `prefers-reduced-motion` turns off the reveals, the count-up and smooth scrolling.
- Focus is always visible (2 px ink outline).

## Verifying a change

1. `npm run check` (what CI runs).
2. For visual changes, look at 1440, 390 and 320 px wide, in all three languages, with no horizontal overflow and no console errors. Switch languages from the footer: client-side navigation between layouts is where hydration problems show up.
3. For layout or font changes, check Safari (WebKit) and Firefox as well as Chrome.
4. For changes to copy, fonts or the hero, rerun the slow-phone profile and update the table above with the new date.
