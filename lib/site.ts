// One place for the public origin and the language alternates, shared by
// page metadata, sitemap.xml and robots.txt. URLs keep the live site's shape
// (trailing slashes, zh-Hans) so search engines see the same pages.
export const SITE = "https://newnal.com";

export const hreflangs = {
  en: "/",
  ko: "/ko/",
  "zh-Hans": "/zh/",
  "x-default": "/",
} as const;

// When the page copy last changed in substance. sitemap.xml reports this as
// <lastmod>; Google trusts lastmod only while it stays accurate, so bump it
// with real copy changes, never on every build.
export const CONTENT_UPDATED = "2026-12-21";
