// JSON-LD. The layout describes the company and the site (siteGraph); each page
// describes itself (homeGraph, nodeGraph). Every value comes from content/ or
// lib/site.ts, the same sources the page renders,
// so the structured data cannot drift from what visitors read.
import { conferenceEvent, email, founder, htmlLang, landing, localePath, moderator, speakers, type Locale } from "@/content/landing";
import { node, nodePath } from "@/content/node";
import { SITE } from "@/lib/site";

const ORG_ID = `${SITE}/#organization`;
const SITE_ID = `${SITE}/#website`;

const plain = (s: string) => s.replace(/\{aios\}/g, "aios").replace(/\*\*/g, "");

const person = (p: { name: string; role: string }) => ({ "@type": "Person", name: p.name, jobTitle: p.role });

function webPage(locale: Locale, path: string, name: string, description: string) {
  const url = `${SITE}${path}`;
  return { "@type": "WebPage", "@id": `${url}#webpage`, url, name, description, inLanguage: htmlLang[locale], isPartOf: { "@id": SITE_ID }, about: { "@id": ORG_ID } };
}

export function siteGraph(locale: Locale) {
  return [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "Newnal",
      legalName: "Newnal Inc.",
      url: `${SITE}/`,
      logo: { "@type": "ImageObject", url: `${SITE}/apple-icon.png`, width: 180, height: 180 },
      email,
      description: landing[locale].meta.description,
      address: {
        "@type": "PostalAddress",
        streetAddress: "서초대로42길 66",
        addressLocality: "서초구",
        addressRegion: "서울특별시",
        addressCountry: "KR",
      },
      contactPoint: { "@type": "ContactPoint", contactType: "partnership inquiries", email, availableLanguage: ["en", "ko", "zh-Hans"] },
    },
    {
      "@type": "WebSite",
      "@id": SITE_ID,
      url: `${SITE}/`,
      name: "Newnal",
      publisher: { "@id": ORG_ID },
      inLanguage: ["en", "ko", "zh-Hans"],
    },
  ];
}

export function homeGraph(locale: Locale) {
  const t = landing[locale];
  return [
    webPage(locale, localePath[locale], t.meta.title, t.meta.description),
    {
      "@type": "Event",
      "@id": `${SITE}/#stanford-2026`,
      name: t.conference.title,
      alternateName: t.conference.sub,
      description: plain(t.conference.body),
      url: conferenceEvent.url,
      startDate: conferenceEvent.start,
      endDate: conferenceEvent.end,
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: {
        "@type": "Place",
        name: conferenceEvent.venue,
        address: {
          "@type": "PostalAddress",
          streetAddress: conferenceEvent.street,
          addressLocality: conferenceEvent.city,
          addressRegion: conferenceEvent.region,
          postalCode: conferenceEvent.postalCode,
          addressCountry: conferenceEvent.country,
        },
      },
      performer: [...speakers, moderator, ...founder].map(person),
    },
  ];
}

export function nodeGraph(locale: Locale) {
  const t = node[locale];
  return [webPage(locale, nodePath[locale], t.meta.title, t.meta.description)];
}

// Serialised for a <script type="application/ld+json">; "<" is escaped so no
// string in the copy can close the script element.
export function toJsonLd(graph: object[]) {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}
