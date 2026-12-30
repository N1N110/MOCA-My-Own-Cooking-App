import { CUISINES } from "./cuisines";
import { ORDER, PLATES } from "./plates";
import { SAMPLE } from "./sample-recipes";
import { LEVELS, type Cuisine, type Recipe } from "./types";

export const total = (r: Recipe) => r.prep + r.cook + r.rest;
export const duration = (m: number) =>
  m < 60 ? `${m} min` : `${Math.floor(m / 60)} hr${m % 60 ? ` ${m % 60} min` : ""}`;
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
