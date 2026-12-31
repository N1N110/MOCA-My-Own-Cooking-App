import { CUISINES } from "./cuisines";
import { parseQuantity } from "./scale";
import { uid, type Draft } from "./store";
import type { Cat, Recipe } from "./types";

const WEEK = 10080;

export const blankIngredient = () => ({ id: uid(), q: "", u: "", n: "" });
export const blankStep = () => ({ id: uid(), t: "", x: "", m: "", use: {} });
export const blankDraft = (): Draft => ({
  id: "",
  title: "",
  desc: "",
  cat: "Dinner",
  from: "",
  cui: "",
  level: "1",
  prep: "",
  cook: "",
  rest: "",
  serves: "4",
  unit: "servings",
  img: "",
  ing: [blankIngredient(), blankIngredient(), blankIngredient()],
  steps: [blankStep()],
});

export const toDraft = (r: Recipe): Draft => ({
  id: r.id,
  title: r.title,
  desc: r.desc,
  cat: r.cat,
  from: r.from ?? "",
  cui: r.cui ?? "",
  level: String(r.level),
  prep: String(r.prep),
  cook: String(r.cook),
  rest: String(r.rest),
  wait: r.wait,
  serves: String(r.serves),
  unit: r.unit,
  img: r.img,
  pos: r.pos,
  art: r.art,
  ing: r.ing.map((g) => ({ ...g, q: g.q == null ? "" : String(+g.q.toFixed(3)) })),
  steps: r.steps.map((s) => ({ ...s, m: s.m ? String(s.m) : "" })),
});

export type Problem = { where: "title" | "time" | "ing" | "steps"; text: string; field: string };

/** What has to be fixed before a recipe can be saved. */
export function check(d: Draft): Problem[] {
  const out: Problem[] = [];
  const add = (where: Problem["where"], text: string, field: string) => out.push({ where, text, field });
  if (!d.title.trim()) add("title", "Give the recipe a name.", "f-title");
  for (const k of ["prep", "cook", "rest", "serves"] as const)
    if (+d[k] < 0 || +d[k] > WEEK)
      add(
        "time",
        k === "serves" ? "Check how much it makes." : "Times go from 0 to 10080 minutes, which is a week.",
        `f-${k}`,
      );
  const ing = usedIngredients(d);
  if (!ing.length) add("ing", "Add at least one ingredient.", d.ing.length ? `n-${d.ing[0].id}` : "add-ing");
  for (const g of ing) {
    const q = parseQuantity(g.q);
    if (!g.n.trim()) add("ing", "Name every ingredient that has a quantity.", `n-${g.id}`);
    else if (Number.isNaN(q))
      add("ing", "Quantities need to be numbers, such as 250, 1/2 or 1.5.", `q-${g.id}`);
    else if (q != null && q < 0) add("ing", "Quantities can’t be below zero.", `q-${g.id}`);
  }
  const steps = usedSteps(d);
  if (!steps.length)
    add("steps", "Add at least one step.", d.steps.length ? `x-${d.steps[0].id}` : "add-step");
  for (const s of steps) if (!s.x.trim()) add("steps", "Each step needs an instruction.", `x-${s.id}`);
  return out;
}
const usedIngredients = (d: Draft) => d.ing.filter((g) => g.n.trim() || g.q.trim());
const usedSteps = (d: Draft) => d.steps.filter((s) => s.x.trim() || s.t.trim());

/** Turns the form into a recipe. Call check() first. */
export function toRecipe(d: Draft, id: string, added: number): Recipe {
  const whole = (v: string) => Math.max(0, Math.round(+v || 0));
  const ing = usedIngredients(d).map((g) => ({
    ...g,
    q: parseQuantity(g.q) || null,
    u: g.u.trim(),
    n: g.n.trim(),
  }));
  const kept = new Set(ing.map((g) => g.id));
  return {
    id,
    added,
    title: d.title.trim(),
    desc: d.desc.trim(),
    cat: d.cat as Cat,
    from: d.from.trim(),
    cui: d.cui,
    level: +d.level,
    prep: whole(d.prep),
    cook: whole(d.cook),
    rest: whole(d.rest),
    wait: d.wait,
    serves: whole(d.serves) || 1,
    unit: d.unit.trim() || "servings",
    img: d.img,
    pos: d.pos,
    art: d.art,
    ing,
    steps: usedSteps(d).map((s) => ({
      ...s,
      m: Math.max(0, +s.m || 0),
      use: Object.fromEntries(Object.entries(s.use).filter(([k]) => kept.has(k))),
    })),
  };
}

/** "Crème brûlée" becomes creme-brulee, with a few letters added if that address is taken. */
export function newId(title: string, taken: (id: string) => boolean) {
  const slug =
    title
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 40)
      .replace(/-$/, "") || "recipe";
  let id = slug;
  while (id === "new" || taken(id)) id = `${slug}-${uid()}`;
  return id;
}

export const cuisineForPlace = (place: string) =>
  CUISINES.find((c) => c.from.some((x) => x.toLowerCase() === place.trim().toLowerCase()))?.id ?? "";
