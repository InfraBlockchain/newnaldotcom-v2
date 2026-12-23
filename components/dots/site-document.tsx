import { restorePlace } from "@/lib/keep-place";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { GeistPixelCircle, GeistSans, PretendardSite } from "@/lib/fonts";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "@/app/globals.css";
import { htmlLang, landing, localePath, type Locale } from "@/content/landing";
import { SITE, hreflangs } from "@/lib/site";
import { NODE_SLUG, node, nodePath } from "@/content/node";
import { siteGraph, toJsonLd } from "@/lib/structured-data";

const ogLocale: Record<Locale, string> = { en: "en_US", ko: "ko_KR", zh: "zh_CN" };

export function siteMetadata(locale: Locale): Metadata {
  const t = landing[locale].meta;
  return {
    metadataBase: new URL(SITE),
    title: t.title,
    description: t.description,
    alternates: {
      canonical: localePath[locale],
      languages: { ...hreflangs },
    },
    openGraph: {
      type: "website",
      siteName: "Newnal",
      title: t.title,
      description: t.description,
      url: localePath[locale],
      // rendered by `npm run og` from the hero headline (scripts/og-image.mjs)
      images: [{ url: `/n/images/og-${locale}.png`, width: 1200, height: 630, alt: `${t.title}: ${landing[locale].hero.title}` }],
      locale: ogLocale[locale],
      alternateLocale: Object.values(ogLocale).filter((l) => l !== ogLocale[locale]),
    },
    twitter: { card: "summary_large_image", title: t.title, description: t.description, images: [`/n/images/og-${locale}.png`] },
  };
}

export function nodeMetadata(locale: Locale): Metadata {
  const base = siteMetadata(locale);
  const t = node[locale].meta;
  return {
    ...base,
    title: t.title,
    description: t.description,
    alternates: {
      canonical: nodePath[locale],
      languages: Object.fromEntries(Object.entries(hreflangs).map(([k, p]) => [k, `${p}${NODE_SLUG}`])),
    },
    openGraph: { ...base.openGraph, title: t.title, description: t.description, url: nodePath[locale] },
    twitter: { ...base.twitter, title: t.title, description: t.description },
  };
}

export const siteViewport: Viewport = { themeColor: "#f5f4f0", colorScheme: "light" };

export function SiteDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html
      lang={htmlLang[locale]}
      className={`${GeistSans.variable} ${GeistPixelCircle.variable} ${PretendardSite.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        {/* structured data, built from the same copy as the page */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(siteGraph(locale)) }} />
        {children}
        {/* after a language switch, land on the same block before first paint */}
        <script dangerouslySetInnerHTML={{ __html: `(${restorePlace.toString()})()` }} />
      </body>
    </html>
  );
}
