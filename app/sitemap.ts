import type { MetadataRoute } from "next";
import { localePath, locales } from "@/content/landing";
import { CONTENT_UPDATED, SITE, hreflangs } from "@/lib/site";

export const dynamic = "force-static";

// The three language versions of the landing page, each listing the others.
// The legacy v2 pages are noindex and stay out.
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(Object.entries(hreflangs).map(([k, p]) => [k, `${SITE}${p}`]));
  const lastModified = CONTENT_UPDATED;
  return locales.map((l) => ({
    url: `${SITE}${localePath[l]}`,
    lastModified,
    changeFrequency: "monthly",
    priority: l === "en" ? 1 : 0.9,
    alternates: { languages },
  }));
}
