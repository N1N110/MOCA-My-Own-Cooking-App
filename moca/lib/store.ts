"use client";

import { useSyncExternalStore } from "react";
import { PALETTES } from "./palettes";
import { SAMPLE, SAMPLE_FAVORITES } from "./sample-recipes";
import type { Collection, Recipe, Timer } from "./types";

// Everything a person adds or changes, kept in this browser for now.
// Stage 9 of the build guide replaces the reading and saving in this file with Supabase. The pages only use
// useMoca() and the actions below, so they do not need to change much when that happens.

const KEY = "moca-app-v1";

/** The recipe form keeps text exactly as typed until it is saved. */
export type DraftIngredient = { id: string; q: string; u: string; n: string; s?: string };
export type DraftStep = { id: string; t: string; x: string; m: string; use: Record<string, number> };
export type Draft = {
  id: string;
  title: string;
  desc: string;
  cat: string;
  from: string;
  cui: string;
  level: string;
  prep: string;
  cook: string;
  rest: string;
  wait?: Recipe["wait"];
  serves: string;
  unit: string;
  img: string;
  pos?: string;
  art?: number;
  ing: DraftIngredient[];
  steps: DraftStep[];
};

export type Saved = {
  /** Recipes you added, and your edited copies of the samples. */
  mine: Recipe[];
  /** Samples you deleted. */
  removed: string[];
  favorites: string[];
  collections: Collection[];
  viewed: string[];
  servings: Record<string, number>;
  cookStep: Record<string, number>;
  timers: Timer[];
  palette: string;
  mode: "light" | "dark" | "system";
  view: "grid" | "list";
  savedView: "cards" | "list";
  browseBy: "cuisine" | "meal";
  draft: { key: string; data: Draft } | null;
};

const INITIAL: Saved = {
  mine: [],
  removed: [],
  favorites: SAMPLE_FAVORITES,
  collections: [
    {
      id: "sunday",
      name: "Sunday cooking",
      ids: ["jerk-chicken", "macaroni-pie", "ropa-vieja", "butter-chicken"],
    },
    {
      id: "quick",
      name: "Quick weeknights",
      ids: ["green-spaghetti", "spaghetti-carbonara", "shakshouka", "moros-y-cristianos"],
    },
  ],
  viewed: ["mushroom-risotto", "butter-chicken", "red-lentil-salad", "croque-monsieur"],
  servings: {},
  cookStep: {},
  timers: [],
  palette: "ember",
  mode: "system",
  view: "grid",
  savedView: "cards",
  browseBy: "cuisine",
  draft: null,
};

let state = INITIAL;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
    state =
      saved && Array.isArray(saved.mine)
        ? { ...INITIAL, ...saved, mode: saved.mode ?? INITIAL.mode }
        : INITIAL;
    // Someone may still have a theme that has since been removed.
    if (!PALETTES.some((p) => p.id === state.palette)) state = { ...state, palette: INITIAL.palette };
  } catch {
    state = INITIAL;
  }
}

export function getState() {
  if (!loaded && typeof window !== "undefined") {
    loaded = true;
    load();
  }
  return state;
}

function onOtherTab(e: StorageEvent) {
  if (e.key !== KEY) return;
  load();
  listeners.forEach((f) => f());
}

function subscribe(listener: () => void) {
  if (!listeners.size) window.addEventListener("storage", onOtherTab);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (!listeners.size) window.removeEventListener("storage", onOtherTab);
  };
}

/** Changes part of the state. Returns false when the browser would not store it. */
export function update(change: Partial<Saved> | ((s: Saved) => Partial<Saved>)) {
  const now = getState();
  state = { ...now, ...(typeof change === "function" ? change(now) : change) };
  let stored = true;
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    stored = false;
  }
  listeners.forEach((f) => f());
  return stored;
}

let cache: { mine: Recipe[]; removed: string[]; list: Recipe[] } | null = null;
/** The samples with your changes on top, then your own recipes. */
export function recipesOf({ mine, removed }: Pick<Saved, "mine" | "removed">) {
  if (cache?.mine === mine && cache.removed === removed) return cache.list;
  const list = [
    ...SAMPLE.filter((r) => !removed.includes(r.id)).map((r) => mine.find((m) => m.id === r.id) ?? r),
    ...mine.filter((m) => !SAMPLE.some((r) => r.id === m.id)),
  ];
  cache = { mine, removed, list };
  return list;
}

const never = () => () => {};
/** False on the server and for the first paint, then true once this browser's own data is in. */
export const useReady = () =>
  useSyncExternalStore(
    never,
    () => true,
    () => false,
  );

export function useMoca() {
  const s = useSyncExternalStore(subscribe, getState, () => INITIAL);
  return { ...s, recipes: recipesOf(s) };
}

export const uid = () => Math.random().toString(36).slice(2, 8);
export const findRecipe = (id: string) => recipesOf(getState()).find((r) => r.id === id);

/* ---------- Actions ---------- */

export function toggleFavorite(id: string) {
  const on = !getState().favorites.includes(id);
  update((s) => ({ favorites: on ? [...s.favorites, id] : s.favorites.filter((x) => x !== id) }));
  return on;
}

export function setServings(r: Recipe, n: number | null) {
  update((s) => {
    const servings = { ...s.servings };
    if (n == null) delete servings[r.id];
    else servings[r.id] = Math.max(1, Math.min(99, n));
    return { servings };
  });
}

export const markViewed = (id: string) =>
  update((s) => ({ viewed: [id, ...s.viewed.filter((x) => x !== id)].slice(0, 8) }));

export const setCookStep = (id: string, step: number) =>
  update((s) => ({ cookStep: { ...s.cookStep, [id]: step } }));

export function saveRecipe(r: Recipe) {
  return update((s) => {
    const servings = { ...s.servings };
    const cookStep = { ...s.cookStep };
    delete servings[r.id];
    delete cookStep[r.id];
    const known = s.mine.some((m) => m.id === r.id);
    return {
      mine: known ? s.mine.map((m) => (m.id === r.id ? r : m)) : [...s.mine, r],
      servings,
      cookStep,
      draft: null,
    };
  });
}

/** Deletes a recipe and returns a function that puts it back where it was. */
export function deleteRecipe(r: Recipe) {
  const before = getState();
  const own = before.mine.find((m) => m.id === r.id);
  const sample = SAMPLE.some((x) => x.id === r.id);
  const inside = before.collections.filter((c) => c.ids.includes(r.id)).map((c) => c.id);
  const timers = before.timers.filter((t) => t.recipeId === r.id);
  update((s) => ({
    mine: s.mine.filter((m) => m.id !== r.id),
    removed: sample ? [...s.removed, r.id] : s.removed,
    collections: s.collections.map((c) => ({ ...c, ids: c.ids.filter((x) => x !== r.id) })),
    timers: s.timers.filter((t) => t.recipeId !== r.id),
  }));
  return () =>
    update((s) => ({
      mine: own ? [...s.mine, own] : s.mine,
      removed: s.removed.filter((x) => x !== r.id),
      collections: s.collections.map((c) => (inside.includes(c.id) ? { ...c, ids: [...c.ids, r.id] } : c)),
      timers: [...s.timers, ...timers],
    }));
}

export const restoreSamples = () => update(({ palette, mode }) => ({ ...INITIAL, palette, mode }));

/** Why a collection name can't be used, or an empty string when it can. */
export function nameProblem(name: string, skip?: string) {
  const v = name.trim().toLowerCase();
  if (!v) return "Give the collection a name.";
  return getState().collections.some((c) => c.id !== skip && c.name.toLowerCase() === v)
    ? "You already have a collection with that name."
    : "";
}

export const setCollections = (change: (list: Collection[]) => Collection[]) =>
  update((s) => ({ collections: change(s.collections) }));
