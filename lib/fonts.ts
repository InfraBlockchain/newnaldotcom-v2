import localFont from "next/font/local";

// Only the Circle cut of Geist Pixel. Importing geist/font/pixel registers and
// preloads all five pixel cuts (about 130 KB) even when one is used.
export const GeistPixelCircle = localFont({
  src: "../node_modules/geist/dist/fonts/geist-pixel/GeistPixel-Circle.woff2",
  variable: "--font-geist-pixel-circle",
  weight: "500",
  adjustFontFallback: false,
});


// Geist for all Latin text, declared here (not via geist/font/sans) to set
// font-display: block. It is preloaded and small, so it lands about when text
// would first paint; in exchange nothing re-wraps when it arrives (the heavy
// hero headline shifted 0.08 CLS on a slow phone with the default swap).
export const GeistSans = localFont({
  src: "../node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "block",
  // no generic fallbacks here: next/font puts them inside --font-geist-sans,
  // where system-ui would draw Hangul before Pretendard ever gets a chance.
  // The full stack (Pretendard, then Chinese faces) lives in globals.css.
});

// Pretendard cut to the Hangul this site uses (scripts/subset-pretendard.mjs):
// one 62 KB file, all weights. The full dynamic subset in globals.css stays
// behind it for any syllable added to the copy before the subset is rebuilt.
// Not preloaded: English and Chinese pages use it only for a few Korean words.
export const PretendardSite = localFont({
  src: "./fonts/pretendard-site.woff2",
  variable: "--font-pretendard-site",
  weight: "45 920",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});
