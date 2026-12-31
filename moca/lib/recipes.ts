import { CUISINES } from "./cuisines";
import { ORDER, PLATES } from "./plates";
import { SAMPLE } from "./sample-recipes";
import { LEVELS, type Cuisine, type Recipe } from "./types";

/** From the first step to the plate, waiting included. For sorting and filtering, where it decides if dinner is today. */
export const total = (r: Recipe) => r.prep + r.cook + r.rest;
/** A short rest is part of being in the kitchen. A longer one is named on its own. */
const LONG_WAIT = 30;
export const kitchenTime = (r: Recipe) => (r.rest < LONG_WAIT ? total(r) : r.prep + r.cook);
/** "4 hr marinade", "overnight soak", or nothing when there is no real wait. */
export const waitText = (r: Recipe) =>
  r.rest < LONG_WAIT ? "" : `${r.rest >= 600 ? "overnight" : duration(r.rest)} ${r.wait ?? "rest"}`;
export const waitName = (r: Recipe) =>
  r.wait
    ? { marinade: "Marinating", soak: "Soaking", rise: "Rising", chill: "Chilling", cooling: "Cooling" }[r.wait]
    : "Resting";
/** The time shown wherever a dish is listed. */
export const timeText = (r: Recipe) => [duration(kitchenTime(r)), waitText(r)].filter(Boolean).join(" + ");
export const duration = (m: number) =>
  m < 60 ? `${m} min` : `${Math.floor(m / 60)} hr${m % 60 ? ` ${m % 60} min` : ""}`;
/** Which steps are the waiting: the longest timers that together fit in the recipe's waiting time. */
export function waitingSteps(r: Recipe) {
  let left = r.rest < LONG_WAIT ? 0 : r.rest;
  const waiting = new Set<string>();
  for (const s of [...r.steps].sort((a, b) => b.m - a.m))
    if (s.m && s.m <= left) {
      waiting.add(s.id);
      left -= s.m;
    }
  return waiting;
}
export const recipeCount = (n: number) => `${n} ${n === 1 ? "recipe" : "recipes"}`;

export const cuisineById = (id: string) => CUISINES.find((c) => c.id === id);
export const cuisineOf = (r: Recipe) =>
  r.cui || CUISINES.find((c) => r.from && c.from.includes(r.from))?.id || "";
export const cuisineName = (r: Recipe) => cuisineById(cuisineOf(r))?.name ?? "";
export const inCuisine = (list: Recipe[], id: string) => list.filter((r) => cuisineOf(r) === id);
/** Only cuisines that have something to cook. */
export const liveCuisines = (list: Recipe[]) =>
  CUISINES.filter((c) => list.some((r) => cuisineOf(r) === c.id));
export const placesIn = (list: Recipe[]) =>
  [...new Set(list.flatMap((r) => (r.from ? [r.from] : [])))].sort();

const byId = (list: Recipe[], id: string) => list.find((r) => r.id === id);
export function coverOf(c: Cuisine, list: Recipe[]) {
  const id = c.covers.find((x) => byId(list, x));
  return id ? byId(list, id) : inCuisine(list, c.id)[0];
}
/** Three dishes that stand for a cuisine. */
export function trioOf(c: Cuisine, list: Recipe[]) {
  const covers = c.covers.flatMap((x) => byId(list, x) ?? []);
  return [...new Set([...covers, ...inCuisine(list, c.id)])].slice(0, 3);
}

export const newest = (list: Recipe[]) => [...list].sort((a, b) => b.added - a.added);

/** Every word has to appear in the title, description, meal, place, cuisine, difficulty or ingredients. */
export function matches(r: Recipe, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const text = [
    r.title,
    r.desc,
    r.cat,
    r.from ?? "",
    cuisineName(r),
    LEVELS[r.level],
    ...r.ing.map((g) => g.n),
  ]
    .join(" ")
    .toLowerCase();
  return q.split(/\s+/).every((w) => text.includes(w));
}

export const isPhotoData = (img: string) => img.startsWith("data:");
export const photoUrl = (r: { img: string }, big?: boolean) =>
  !r.img ? "" : isPhotoData(r.img) ? r.img : `/img/${r.img}${big ? "" : "-s"}.jpg`;

/** The home page wheel: your own recipes first, then the samples with the best plates. */
export function wheelList(list: Recipe[]) {
  const rank = (r: Recipe) =>
    PLATES[r.img] == null && !SAMPLE.some((x) => x.id === r.id)
      ? -1
      : ORDER.includes(r.img)
        ? ORDER.indexOf(r.img)
        : 99;
  return [...list].sort((a, b) => rank(a) - rank(b) || b.added - a.added).slice(0, 18);
}
