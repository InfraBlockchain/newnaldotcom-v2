// Builds lib/fonts/pretendard-site.woff2: Pretendard Variable cut down to the
// Hangul this site actually uses (all weights kept). One small file instead
// of dozens of dynamic-subset files, each of which made the browser re-lay
// out every Korean line as it arrived.
//
//   node scripts/subset-pretendard.mjs          regenerate after copy changes
//   node scripts/subset-pretendard.mjs --check  fail if copy uses a syllable
//                                               the subset lacks (runs in CI)
//
// A syllable missing from the subset still renders: the page falls back to
// the full Pretendard dynamic subset, at the cost of extra downloads.
import { readFileSync, writeFileSync, globSync } from "node:fs";
import subsetFont from "subset-font";

const OUT = "lib/fonts/pretendard-site.woff2";
const MANIFEST = "lib/fonts/pretendard-site.txt";
const SOURCES = ["content/**/*.ts", "components/**/*.tsx", "app/(en)/**/*.tsx", "app/(intl)/**/*.tsx", "lib/**/*.ts"];
// Hangul syllables and compatibility jamo, plus CJK punctuation Geist lacks
const WANTED = /[\uac00-\ud7a3\u3130-\u318f\u3000-\u303f\uff01-\uff5e]/u;

const used = new Set();
for (const file of SOURCES.flatMap((g) => globSync(g))) {
  for (const ch of readFileSync(file, "utf8")) if (WANTED.test(ch)) used.add(ch);
}
const text = [...used].sort().join("");

if (process.argv.includes("--check")) {
  const have = new Set(readFileSync(MANIFEST, "utf8").trim());
  const missing = [...used].filter((c) => !have.has(c));
  if (missing.length) {
    console.error(`pretendard-site is missing ${missing.length} character(s): ${missing.join("")}\nRun: npm run fonts`);
    process.exit(1);
  }
  console.log(`pretendard-site covers all ${used.size} characters`);
} else {
  const src = readFileSync("node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2");
  const out = await subsetFont(src, text, { targetFormat: "woff2" });
  writeFileSync(OUT, out);
  writeFileSync(MANIFEST, text + "\n");
  console.log(`${OUT}: ${used.size} characters, ${(out.length / 1024).toFixed(1)} KB`);
}
