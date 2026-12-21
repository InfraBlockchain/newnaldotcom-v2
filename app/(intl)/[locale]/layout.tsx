import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { SiteDocument, siteMetadata, siteViewport } from "@/components/dots/site-document";
import type { Locale } from "@/content/landing";

const intl = ["ko", "zh"] as const;
type IntlLocale = (typeof intl)[number];
const isIntl = (v: string): v is IntlLocale => (intl as readonly string[]).includes(v);

export const dynamicParams = false;
export function generateStaticParams() {
  return intl.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isIntl(locale) ? siteMetadata(locale) : {};
}
export const viewport = siteViewport;

export default async function IntlLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isIntl(locale)) notFound();
  return <SiteDocument locale={locale as Locale}>{children}</SiteDocument>;
}
