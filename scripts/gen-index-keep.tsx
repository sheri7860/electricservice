// Writes src/data/indexKeep.json: the city, city+service and state+service pages that keep
// index,follow. A page is kept when Search Console showed it (or the legacy nested URL that now
// 301s to it) at least MIN_IMPRESSIONS times; every other "-in-" page is noindexed and left out
// of the sitemap so Google sees a smaller set of pages that searchers actually reached.
// Input is a Search Console Performance export converted to text ("-- Pages" section, "url | clicks | impressions | ...").
// Run with: npx tsx --tsconfig tsconfig.json scripts/gen-index-keep.tsx <report.txt>
import { readFileSync, writeFileSync } from "node:fs";
import { coveredStates } from "@/content/locations";

const MIN_IMPRESSIONS = 5;
const codes = new Map(coveredStates.map((s) => [s.slug, s.code.toLowerCase()]));

const text = readFileSync(process.argv[2], "utf8").replace(/^﻿/, "");
const rows = text.split("-- Pages")[1].split("\n-- ")[0].trim().split(/\r?\n/).slice(1).map((l) => l.split(" | "));

/** Flat URL a legacy nested URL now redirects to (mirrors public/_redirects). */
function flat(path: string) {
  const m = /^\/locations\/([^/]+)\/(?:([^/]+)\/(?:([^/]+)\/)?)?$/.exec(path);
  if (!m) return path;
  const [, state, city, service] = m;
  const code = codes.get(state);
  if (!city) return `/electricians-in-${state}/`;
  if (!code) return path;
  return service ? `/${service}-in-${city}-${code}/` : `/electricians-in-${city}-${code}/`;
}

const impressions = new Map<string, number>();
for (const [url, , impr] of rows) {
  const path = flat(url.replace(/^https:\/\/brightlaneelectric\.com/, ""));
  impressions.set(path, (impressions.get(path) ?? 0) + Number(impr));
}
const keep = [...impressions].filter(([p, n]) => n >= MIN_IMPRESSIONS && /-in-/.test(p)).map(([p]) => p).sort();
writeFileSync("src/data/indexKeep.json", JSON.stringify(keep, null, 1) + "\n");
console.log(`indexKeep: ${keep.length} pages with >= ${MIN_IMPRESSIONS} impressions`);
