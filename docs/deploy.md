# Deploying

## Today

- **Production:** newnal.com is a single static HTML page on Route 53 → CloudFront → S3, outside this repository.
- **This repo:** Vercel builds a preview for each pull request. CI (`.github/workflows/check.yml`) must be green before a change counts as ready.

## Production cutover checklist

Moving newnal.com to this site is a team decision. Each step below that touches DNS, hosting or search consoles needs that approval.

1. **Copy approved.** The team has reviewed every line in [content.md](content.md) under "Awaiting team review".
2. **Hosting chosen.**
   - **Vercel (recommended):** the project already builds there, and `next/image` and the Next server work unchanged. Production means pointing the Route 53 records at Vercel.
   - **The existing S3 + CloudFront:** it needs `output: "export"` with unoptimised images, plus a CloudFront function that serves `/ko/` from `/ko/index.html`.
3. **URLs preserved.** These keep working with no redirects: `/`, `/ko/`, `/zh/`, `/sitemap.xml`, `/robots.txt` and the PDFs under `/docs/`. The live page also references these files:
   - `/favicon.png` (its `Organization` logo);
   - `/images/og-thumbnail.png` (its share image).

   `next.config.ts` already redirects both (308) to `/apple-icon.png` and `/n/images/og-en.png`, so cached social cards and the search engines' logo won't break. Still to do: list the live bucket's other public paths and redirect any that are linked from outside.
4. **Share previews checked.** Each language has its own share image (`/n/images/og-{en,ko,zh}.png`, made by `npm run og`). After launch, paste each URL into KakaoTalk, LinkedIn and X and check the card. KakaoTalk caches previews: clear its cache with Kakao's sharing debugger if an old card shows.
5. **Verify on the deployed site,** separately from the local check:
   - all three URLs return 200, `/ko` redirects with a 308, and `sitemap.xml` and `robots.txt` match `lib/site.ts`;
   - rerun the `aeo` audit script against the production origin;
   - run Google's Rich Results Test on all three pages;
   - rerun the slow-phone performance profile and add the numbers to [architecture.md](architecture.md).

## After launch: search engines

- **Google Search Console:** verify the domain, submit `https://newnal.com/sitemap.xml` and inspect the three URLs.
- **Bing Webmaster Tools:** verify, then submit the sitemap. Bing's index feeds Copilot, DuckDuckGo and part of ChatGPT search. IndexNow is optional. It needs a key file hosted on the site, and a 200 response only means the URL was received.
- **Brave Search** has no console. Its re-fetch form is at search.brave.com/submit-url.
- **Naver Search Advisor:** Naver is a major search engine in Korea. Register the site and submit the sitemap there too.
- When the copy changes in substance, bump `CONTENT_UPDATED` in `lib/site.ts` so the sitemap's `<lastmod>` stays honest.
