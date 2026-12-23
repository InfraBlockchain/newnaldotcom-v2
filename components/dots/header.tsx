"use client";

import Link from "next/link";
import { LocaleLink } from "./locale-link";
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, Check, Globe, Menu } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { NewnalLogo } from "./logo";
import { Rich, plain } from "./rich";
import { cn } from "@/lib/utils";
import { useReduce } from "@/lib/use-reduce";
import { htmlLang, landing, localeLabel, localePath, locales, type Locale } from "@/content/landing";

const DARK_SECTIONS = new Set(["data", "attacks", "contact"]);

// page: the path below the language root ("" for the landing page). Section
// links point back to the landing page from any other page.
export function Header({ locale, page = "" }: { locale: Locale; page?: string }) {
  const home = page ? localePath[locale] : "";
  const t = landing[locale];
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const onTone = (e: Event) => setActive((e as CustomEvent<string>).detail);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("tone", onTone);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("tone", onTone);
    };
  }, []);

  const dark = DARK_SECTIONS.has(active);
  const links = [
    { id: "data", label: t.nav.data },
    { id: "aios", label: t.nav.aios },
    { id: "proof", label: t.nav.proof },
    { id: "roles", label: t.nav.partners },
  ];
  const ways = [
    { id: "services", title: t.ways.services.title, body: t.ways.services.lede },
    { id: "existing", title: t.ways.existing.title, body: t.ways.existing.lede },
    { id: "devices", title: t.ways.devices.title, body: t.ways.devices.lede },
  ];

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center pt-4">
      <div
        data-dark={dark || undefined}
        className={cn(
          "shell pointer-events-auto relative flex items-center justify-between gap-6 rounded-full pl-6 pr-2 transition-all duration-500 ease-(--ease-out)",
          scrolled ? "glass-strong h-14" : "h-16 border border-transparent bg-transparent",
          dark && scrolled && "!bg-[rgb(20_20_24/0.62)] !border-white/12 !shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_20px_40px_-20px_rgb(0_0_0/0.6)]",
          dark ? "text-white" : "text-ink",
        )}
      >
        <ScrollProgress shown={scrolled} />
        <Link href={localePath[locale]} aria-label="Newnal" className="hit shrink-0">
          <NewnalLogo className="h-[18px] w-auto" />
        </Link>

        <NavigationMenu viewport={false} className="hidden lg:flex">
          <NavigationMenuList className="gap-1">
            <NavigationMenuItem>
              <NavigationMenuTrigger
                className={cn(
                  "h-10 rounded-full bg-transparent px-4 text-[0.9375rem] font-semibold tracking-[-0.01em] hover:bg-current/8 focus:bg-current/8 data-open:bg-current/8",
                  dark ? "text-white" : "text-ink",
                )}
              >
                {t.nav.ways}
              </NavigationMenuTrigger>
              <NavigationMenuContent className="!mt-3 !rounded-[22px] !border-0 !bg-white/88 !p-2 !shadow-[0_30px_60px_-24px_rgb(13_13_16/0.35)] !ring-1 !ring-black/5 backdrop-blur-2xl">
                <ul className="grid w-[520px] gap-1">
                  {ways.map((w) => (
                    <li key={w.id}>
                      <NavigationMenuLink asChild>
                        <a href={`${home}#${w.id}`} className="group/way flex-col !items-start gap-1 rounded-2xl !p-4 hover:!bg-ink/5">
                          <span className="flex w-full items-center justify-between text-[1.0625rem] font-bold tracking-[-0.02em] text-ink">
                            {w.title}
                            <span className="size-2 rounded-full bg-ink/15 transition-colors group-hover/way:bg-signal" />
                          </span>
                          <span className="text-[0.875rem] leading-snug text-muted"><Rich text={w.body} strong="font-medium" /></span>
                        </a>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            {links.map((l) => (
              <NavigationMenuItem key={l.id}>
                <NavigationMenuLink asChild>
                  <a
                    href={`${home}#${l.id}`}
                    className={cn(
                      "relative h-10 rounded-full px-4 !py-0 text-[0.9375rem] font-semibold tracking-[-0.01em] hover:!bg-current/8",
                      l.id === "aios" && "aios-link",
                    )}
                  >
                    {l.id === "aios" ? <span className="aios text-[1.05rem]">aios</span> : l.label}
                    <span
                      className={cn(
                        "absolute bottom-1 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-signal transition-all duration-300",
                        active === l.id ? "scale-100 opacity-100" : "scale-0 opacity-0",
                      )}
                    />
                  </a>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-1.5">
          <NavigationMenu viewport={false} className="hidden md:flex">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger
                  aria-label={t.nav.language}
                  className={cn(
                    "h-10 gap-1.5 rounded-full bg-transparent px-3.5 text-[0.875rem] font-semibold hover:bg-current/8 focus:bg-current/8 data-open:bg-current/8",
                    dark ? "text-white" : "text-ink",
                  )}
                >
                  <Globe className="size-4" />
                  {locale.toUpperCase()}
                </NavigationMenuTrigger>
                <NavigationMenuContent className="!right-0 !left-auto !mt-3 !rounded-[18px] !border-0 !bg-white/90 !p-1.5 !shadow-[0_30px_60px_-24px_rgb(13_13_16/0.35)] !ring-1 !ring-black/5 backdrop-blur-2xl">
                  <ul className="grid w-44">
                    {locales.map((l) => (
                      <li key={l}>
                        <NavigationMenuLink asChild>
                          <LocaleLink href={`${localePath[l]}${page}`} hrefLang={l} className="justify-between rounded-xl !px-3 !py-2.5 text-[0.9375rem] font-medium text-ink hover:!bg-ink/5">
                            <span lang={htmlLang[l]}>{localeLabel[l]}</span>
                            {l === locale && <Check className="size-4 text-signal" />}
                          </LocaleLink>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <Button asChild size="nav" variant={dark ? "paper" : "default"} className="hidden sm:inline-flex">
            <a href={`mailto:${t.contact.email}`}>
              {t.nav.cta}
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5" />
            </a>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon-lg" className="size-11 lg:hidden" aria-label={t.nav.menu}>
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[88vw] max-w-sm border-0 bg-[#f5f4f0]/95 p-8 backdrop-blur-2xl">
              <SheetTitle className="sr-only">{t.nav.menu}</SheetTitle>
              <NewnalLogo className="h-5 w-auto" />
              <nav className="mt-12 flex flex-col gap-1">
                {[links[0], { id: "ways", label: t.nav.ways }, ...links.slice(1)].map((l) => (
                  <a key={l.id} href={`${home}#${l.id}`} className="py-2.5 text-[1.375rem] font-semibold tracking-[-0.025em] text-ink">
                    {l.id === "aios" ? <span className="aios">aios</span> : plain(l.label)}
                  </a>
                ))}
              </nav>
              {/* the footer's three-way switch, on the light panel */}
              <div className="mt-10 grid grid-cols-3 gap-1 rounded-full bg-ink/5 p-1 ring-1 ring-ink/8">
                {locales.map((l) => (
                  <LocaleLink key={l} href={`${localePath[l]}${page}`} hrefLang={l} aria-current={l === locale ? "true" : undefined} className={cn("flex min-h-11 items-center justify-center whitespace-nowrap rounded-full px-2 text-sm font-semibold", l === locale ? "bg-ink text-white" : "text-ink/70")}>
                    <span lang={htmlLang[l]}>{localeLabel[l]}</span>
                  </LocaleLink>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

/* Reading progress along the pill's bottom edge: a dotted track with a red
   line that fills as the page scrolls. Inset past the rounded ends; shown once
   the pill has its glass. Reduced motion follows the scroll without the spring. */
function ScrollProgress({ shown }: { shown: boolean }) {
  const { scrollYProgress } = useScroll();
  const reduce = useReduce();
  const smooth = useSpring(scrollYProgress, { stiffness: 220, damping: 34, mass: 0.3 });
  return (
    <span aria-hidden className={cn("pointer-events-none absolute inset-x-7 bottom-[3px] h-[2px] transition-opacity duration-500", shown ? "opacity-100" : "opacity-0")}>
      <span className="absolute inset-0 bg-[radial-gradient(circle,currentColor_0.7px,transparent_1.1px)] bg-[size:6px_2px] bg-repeat-x opacity-[0.12]" />
      <motion.span style={{ scaleX: reduce ? scrollYProgress : smooth }} className="absolute inset-0 origin-left rounded-full bg-signal" />
    </span>
  );
}
