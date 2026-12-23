import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

// Same rules as the live robots.txt, so paths it kept out stay out.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/uploads/", "/screenshots/", "/sa/"] },
    sitemap: `${SITE}/sitemap.xml`,
  };
}
