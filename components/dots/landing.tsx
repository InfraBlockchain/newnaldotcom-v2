import { TooltipProvider } from "@/components/ui/tooltip";
import { Header } from "./header";
import { Hero } from "./hero";
import { Why } from "./why";
import { Ways } from "./ways";
import { OS } from "./os";
import { Data } from "./data";
import { Proof } from "./proof";
import { Conference } from "./conference";
import { Roles } from "./roles";
import { Contact } from "./contact";
import { ToneController } from "./tone-controller";
import { Review } from "./review";
import { KeepPlace } from "./locale-link";
import { homeGraph, toJsonLd } from "@/lib/structured-data";
import type { Locale } from "@/content/landing";

export function Landing({ locale }: { locale: Locale }) {
  return (
    <TooltipProvider delayDuration={150}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(homeGraph(locale)) }} />
      <ToneController />
      <KeepPlace locale={locale} />
      <Review />
      <a href="#why" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Header locale={locale} />
      <main>
        <Hero locale={locale} />
        <Why locale={locale} />
        <Data locale={locale} />
        <Ways locale={locale} />
        <OS locale={locale} />
        <Proof locale={locale} />
        <Conference locale={locale} />
        <Roles locale={locale} />
      </main>
      <footer>
        <Contact locale={locale} />
      </footer>
    </TooltipProvider>
  );
}
