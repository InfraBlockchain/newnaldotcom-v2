// JSON-LD for each language version of the landing page. Every value comes
// from content/landing.ts or lib/site.ts, the same sources the page renders,
// so the structured data cannot drift from what visitors read.
import { conferenceEvent, email, founder, htmlLang, landing, localePath, moderator, speakers, type Locale } from "@/content/landing";
import { SITE } from "@/lib/site";

const ORG_ID = `${SITE}/#organization`;
const SITE_ID = `${SITE}/#website`;

const plain = (s: string) => s.replace(/\{aios\}/g, "aios").replace(/\*\*/g, "");

export function structuredData(locale: Locale) {
  const t = landing[locale];
  const url = `${SITE}${localePath[locale]}`;
  const inLanguage = htmlLang[locale];
  const person = (p: { name: string; role: string }) => ({ "@type": "Person", name: p.name, jobTitle: p.role });

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: "Newnal",
        legalName: "Newnal Inc.",
        url: `${SITE}/`,
        logo: { "@type": "ImageObject", url: `${SITE}/apple-icon.png`, width: 180, height: 180 },
        email,
        description: t.meta.description,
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
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage,
        isPartOf: { "@id": SITE_ID },
        about: { "@id": ORG_ID },
      },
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
    ],
  };
}

// Serialised for a <script type="application/ld+json">; "<" is escaped so no
// string in the copy can close the script element.
export function jsonLd(locale: Locale) {
  return JSON.stringify(structuredData(locale)).replace(/</g, "\\u003c");
}
