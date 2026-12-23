"use client";

import { useEffect, type ComponentProps } from "react";
import Link from "next/link";
import { PLACE_KEY, rememberPlace, restorePlace } from "@/lib/keep-place";

/** A language link that brings the reader to the same place on the other page. */
export function LocaleLink({ onClick, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      scroll={false}
      onClick={(e) => {
        rememberPlace();
        onClick?.(e);
      }}
    />
  );
}

/** Restores the place after a switch. A full load already restored it before
    paint (inline script); this covers client navigation (ko <-> zh) and
    re-aligns once web fonts have settled the line lengths. */
export function KeepPlace({ locale }: { locale: string }) {
  useEffect(() => {
    if (!sessionStorage.getItem(PLACE_KEY)) return;
    restorePlace();
    const y = scrollY;
    const done = () => sessionStorage.removeItem(PLACE_KEY);
    document.fonts.ready.then(() => {
      if (Math.abs(scrollY - y) < 2) restorePlace();
      done();
    }, done);
  }, [locale]);
  return null;
}
