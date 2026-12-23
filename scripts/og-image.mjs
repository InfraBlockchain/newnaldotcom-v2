// Renders the share images (Open Graph / X cards), one per language:
// public/n/images/og-{en,ko,zh}.png at 1200 × 630.
//
//   npm run og        after the hero headline or the meta title changes
//
// The headline and tagline come from content/landing.ts, the wordmark from
// the official SVG, the type from the site's own font files. Rendering uses
// the installed Google Chrome (set CHROME to another binary if needed);
// Chinese is set in the system's Simplified Chinese face, so render on macOS
// (PingFang SC) to match the site's look on Apple devices.
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { landing } from "../content/landing.ts";

const W = 1200;
const H = 630;
const root = resolve(import.meta.dirname, "..");
const file = (p) => pathToFileURL(join(root, p)).href;
const chrome =
  process.env.CHROME ??
  ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"].find(existsSync);
if (!chrome) throw new Error("Google Chrome not found: set CHROME to a Chrome or Chromium binary");

// the official wordmark's paths, recoloured to ink
const logo = readFileSync(join(root, "public/n/images/newnal-logo-clean.svg"), "utf8")
  .match(/<path[^>]*?\/?>/g)
  .map((tag) => tag.replace(/\/?>$/, "/>"))
  .join("")
  .replace(/fill="[^"]*"/g, 'fill="#0d0d10"');

// Deterministic dot field: a grid that thickens and darkens toward the right,
// a few signal-blue Personal Data Nodes, and one dotted "permitted call" line.
function rng(seed) {
  return () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
}
function field() {
  const rand = rng(7);
  const step = 18;
  let dots = "";
  for (let y = step / 2; y < H; y += step) {
    for (let x = step / 2; x < W; x += step) {
      const t = Math.min(1, Math.max(0, (x - 520) / 560)); // 0 left, 1 right
      const wave = 0.5 + 0.5 * Math.sin(x / 95 + y / 140) * Math.cos(y / 80 - x / 260);
      const k = t * t * (0.55 + 0.45 * wave);
      const r = 1 + 2.7 * k;
      const a = 0.08 + 0.5 * k;
      if (t === 0 && rand() < 0.35) continue; // keep the text side quiet
      dots += `<circle cx="${x}" cy="${y}" r="${r.toFixed(2)}" fill="rgb(13 13 16 / ${a.toFixed(3)})"/>`;
    }
  }
  const nodes = [
    [1008, 153],
    [882, 279],
    [1098, 369],
    [954, 477],
    [834, 531],
  ];
  const red = "#0a84ff"; // newnal.com's accent
  const [a, b] = [nodes[1], nodes[3]];
  let line = "";
  const n = 18;
  for (let i = 1; i < n; i++) {
    const s = i / n;
    const x = a[0] + (b[0] - a[0]) * s + Math.sin(s * Math.PI) * 44;
    const y = a[1] + (b[1] - a[1]) * s;
    line += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="${red}"/>`;
  }
  const rings = nodes
    .map(([x, y], i) => {
      const big = i === 1 || i === 3;
      return `<circle cx="${x}" cy="${y}" r="${big ? 26 : 18}" fill="${red}" opacity="0.07"/>
        <circle cx="${x}" cy="${y}" r="${big ? 15 : 10}" fill="none" stroke="${red}" stroke-opacity="0.55" stroke-width="1.6"/>
        <circle cx="${x}" cy="${y}" r="${big ? 7 : 5}" fill="${red}"/>`;
    })
    .join("");
  return `<svg class="field" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${dots}${line}${rings}</svg>`;
}

const type = {
  en: { size: 60, lead: 1.0, track: "-0.048em", weight: 820, width: 700 },
  ko: { size: 54, lead: 1.16, track: "-0.035em", weight: 800, width: 700 },
  zh: { size: 56, lead: 1.18, track: "-0.01em", weight: 700, width: 620 },
};
const lang = { en: "en", ko: "ko", zh: "zh-Hans" };

function page(locale) {
  const t = landing[locale];
  const s = type[locale];
  const tagline = t.meta.title.split(" — ")[1] ?? "";
  return `<!doctype html><html lang="${lang[locale]}"><head><meta charset="utf-8"><style>
  @font-face { font-family: Geist; src: url("${file("node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2")}") format("woff2"); font-weight: 100 900; }
  @font-face { font-family: GeistPixel; src: url("${file("node_modules/geist/dist/fonts/geist-pixel/GeistPixel-Circle.woff2")}") format("woff2"); }
  @font-face { font-family: PretendardSite; src: url("${file("lib/fonts/pretendard-site.woff2")}") format("woff2"); font-weight: 45 920; }
  * { margin: 0; box-sizing: border-box; }
  html, body { width: ${W}px; height: ${H}px; overflow: hidden; }
  body { position: relative; background: #f5f4f0; color: #0d0d10; -webkit-font-smoothing: antialiased;
    font-family: Geist, ${locale === "zh" ? '"PingFang SC", "Microsoft YaHei", "Noto Sans SC"' : "PretendardSite"}, sans-serif; }
  .wash { position: absolute; inset: 0; background: radial-gradient(70% 90% at 92% 50%, #ece9e2 0%, rgb(245 244 240 / 0) 70%); }
  .field { position: absolute; inset: 0; }
  .logo { position: absolute; left: 72px; top: 64px; height: 30px; }
  .tag { position: absolute; left: 72px; top: 112px; font: 600 17px/1 Geist, sans-serif; color: #5b5b62; letter-spacing: -0.005em; }
  h1 { position: absolute; left: 72px; top: 50%; transform: translateY(-46%); width: ${s.width}px;
    font-size: ${s.size}px; line-height: ${s.lead}; letter-spacing: ${s.track}; font-weight: ${s.weight};
    word-break: ${locale === "ko" ? "keep-all" : "normal"}; line-break: strict; text-wrap: balance; }
  .foot { position: absolute; left: 72px; right: 72px; bottom: 56px; display: flex; align-items: baseline; justify-content: space-between; }
  .aios { font: 500 44px/1 GeistPixel, monospace; color: #0d0d10; letter-spacing: -0.01em; }
  .aios i { display: inline-block; width: 9px; height: 9px; margin-left: 10px; border-radius: 50%; background: #0a84ff; vertical-align: 0.12em; }
  .url { font: 600 19px/1 Geist, sans-serif; color: #0d0d10; letter-spacing: -0.01em; background: rgb(245 244 240 / 0.85); padding: 8px 14px; border-radius: 999px; }
  </style></head><body>
  <div class="wash"></div>
  ${field()}
  <svg class="logo" viewBox="0 0 463 117">${logo}</svg>
  <p class="tag">${tagline}</p>
  <h1>${locale === "en" ? t.hero.title : t.hero.title.replace(/([,，]) ?/g, "$1<br>")}</h1>
  <div class="foot"><span class="aios">aios<i></i></span><span class="url">newnal.com</span></div>
  </body></html>`;
}

const tmp = mkdtempSync(join(tmpdir(), "og-"));
try {
  for (const locale of Object.keys(landing)) {
    const html = join(tmp, `og-${locale}.html`);
    const out = join(root, `public/n/images/og-${locale}.png`);
    writeFileSync(html, page(locale));
    execFileSync(chrome, [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--default-background-color=00000000",
      `--user-data-dir=${join(tmp, "profile")}`,
      `--window-size=${W},${H}`,
      "--virtual-time-budget=4000",
      `--screenshot=${out}`,
      pathToFileURL(html).href,
    ], { stdio: "ignore" });
    console.log(`public/n/images/og-${locale}.png`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
