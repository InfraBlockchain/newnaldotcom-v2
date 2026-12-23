import type { MetadataRoute } from "next";
import { localePath, locales } from "@/content/landing";
import { NODE_SLUG } from "@/content/node";
import { CONTENT_UPDATED, SITE, hreflangs } from "@/lib/site";

export const dynamic = "force-static";

// The landing page and the Personal Data Node page, each in three languages
// that list one another.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = CONTENT_UPDATED;
  return ["", NODE_SLUG].flatMap((slug) => {
    const languages = Object.fromEntries(Object.entries(hreflangs).map(([k, p]) => [k, `${SITE}${p}${slug}`]));
    return locales.map((l) => ({
      url: `${SITE}${localePath[l]}${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: slug ? 0.8 : l === "en" ? 1 : 0.9,
      alternates: { languages },
    }));
  });
}
