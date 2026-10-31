import keep from "@/data/indexKeep.json";
import { coveredStates } from "@/content/locations";
import { routes } from "./routes";

const kept = new Set<string>(keep);
const stateHubs = new Set(coveredStates.map((s) => routes.state(s.slug)));

/**
 * City, city+service and state+service pages ("-in-" URLs) stay indexable only when they are on
 * the keep list from Search Console (scripts/gen-index-keep.tsx). State hubs and every non-"-in-"
 * page (home, services, subservices, guides, company pages) are always indexable.
 */
export function isIndexable(path: string) {
  if (!path.includes("-in-") || stateHubs.has(path)) return true;
  return kept.has(path);
}
