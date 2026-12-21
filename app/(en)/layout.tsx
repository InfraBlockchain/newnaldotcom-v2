import type { ReactNode } from "react";
import { SiteDocument, siteMetadata, siteViewport } from "@/components/dots/site-document";

export const metadata = siteMetadata("en");
export const viewport = siteViewport;

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <SiteDocument locale="en">{children}</SiteDocument>;
}
