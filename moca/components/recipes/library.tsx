"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useBrowserLayoutEffect, useFlow } from "@/lib/flow";
import { rememberLibrary } from "@/lib/last-library";
import {
  coverOf,
  cuisineById,
  cuisineOf,
  liveCuisines,
  matches,
  placesIn,
  recipeCount,
  total,
  wheelList,
} from "@/lib/recipes";
import { update, useMoca } from "@/lib/store";
import { CATS, type Recipe } from "@/lib/types";
import { FromAddress } from "../from-address";
import { Icon } from "../icon";
import { Empty, Plate, RecipeRow, RecipeTile } from "../recipe-bits";

type Filters = {
  q: string;
  cat: string;
  cui: string;
  from: string;
  time: number;
  level: number;
  sort: "new" | "time" | "az";
};
const NONE: Filters = { q: "", cat: "All", cui: "", from: "", time: 0, level: 0, sort: "new" };
const pick = <T,>(options: readonly T[], v: unknown, otherwise: T) =>
  options.includes(v as T) ? (v as T) : otherwise;

/** The address can be typed by anyone, so anything it should not hold falls back to "no filter". */
function read(search: string): Filters {
  const p = new URLSearchParams(search);
  const cui = p.get("cui") ?? "";
  return {
    q: (p.get("q") ?? "").slice(0, 80),
    cat: pick(["All", ...CATS], p.get("cat"), "All"),
    cui: cuisineById(cui) ? cui : "",
    from: (p.get("from") ?? "").slice(0, 80),
    time: pick([0, 30, 60], Number(p.get("time")), 0),
    level: pick([0, 1, 2, 3], Number(p.get("level")), 0),
    sort: pick(["new", "time", "az"] as const, p.get("sort"), "new"),
  };
}
function address(f: Filters) {
  const p = new URLSearchParams();
  for (const k of Object.keys(NONE) as (keyof Filters)[]) if (f[k] !== NONE[k]) p.set(k, String(f[k]));
  const s = p.toString();
  return s ? `/recipes?${s}` : "/recipes";
}

/** Search and filters live in the address, so a refresh or a shared link brings back the same view. */
const FromUrl = () => <Library search={useSearchParams().toString()} />;

export function LibraryFromUrl() {
  return (
    <FromAddress plain={<Library search="" />}>
      <FromUrl />
    </FromAddress>
  );
}

function Library({ search }: { search: string }) {
  const { recipes, browseBy, view } = useMoca();
  const [f, setF] = useState(() => read(search));
  function set(change: Partial<Filters>) {
    const next = { ...f, ...change };
    setF(next);
    window.history.replaceState(null, "", address(next));
  }
  // Follow the address when a link changes it. While someone types it runs a moment behind, so ignore it until it has caught up.
  useEffect(() => {
    const now = read(window.location.search);
    if (address(now) === address(read(search))) setF((was) => (address(was) === address(now) ? was : now));
  }, [search]);
  const byCuisine = browseBy !== "meal";

  const box = useRef<HTMLInputElement>(null);
  const wantFind = new URLSearchParams(search).has("find");
  // Before the page is drawn, because ordinary effects wait until the page transition has finished.
  useBrowserLayoutEffect(() => {
    if (!wantFind) return;
    box.current?.focus();
    window.history.replaceState(null, "", "/recipes");
  }, [wantFind]);
  const here = address(f);
  useEffect(() => rememberLibrary(here), [here]);

  const inCui = (r: Recipe) => !f.cui || cuisineOf(r) === f.cui;
  const inPlace = (r: Recipe) => !f.from || r.from === f.from;
  const inMeal = (r: Recipe) => f.cat === "All" || r.cat === f.cat;
  const wide = recipes.filter(
    (r) => matches(r, f.q) && (!f.time || total(r) <= f.time) && (!f.level || r.level === f.level),
  );
  // The strip counts what the other choices leave, so a number never promises recipes that aren't there.
  const base = byCuisine ? wide.filter(inMeal) : wide.filter((r) => inCui(r) && inPlace(r));
  const order = {
    new: (a: Recipe, b: Recipe) => b.added - a.added,
    az: (a: Recipe, b: Recipe) => a.title.localeCompare(b.title),
    time: (a: Recipe, b: Recipe) => total(a) - total(b),
  };
  const out = wide.filter((r) => inCui(r) && inPlace(r) && inMeal(r)).sort(order[f.sort]);

  const wheel = wheelList(recipes);
  const strip = byCuisine
    ? liveCuisines(recipes).map((c) => ({
        v: c.id,
        label: c.short || c.name,
        plate: coverOf(c, recipes) as Recipe | undefined,
        count: base.filter((r) => cuisineOf(r) === c.id).length,
      }))
    : CATS.map((c) => ({
        v: c as string,
        label: c as string,
        plate: wheel.find((r) => r.cat === c) ?? recipes.find((r) => r.cat === c),
        count: base.filter((r) => r.cat === c).length,
      }));
  const chosen = byCuisine ? f.cui : f.cat;
  const all = byCuisine ? "" : "All";
  const choose = (v: string) => set(byCuisine ? { cui: v, from: "" } : { cat: v });

  const found = out.map((r) => r.id).join();
  const results = useFlow<HTMLDivElement>(`${view} ${found}`);
  const side = useFlow<HTMLDivElement>(String(byCuisine));
  const body = useFlow<HTMLDivElement>(`${f.cui} ${f.from}`);
  const chips = useFlow<HTMLDivElement>(f.cui);

  const places = f.cui ? placesIn(recipes.filter(inCui)) : [];
  const filtered = here !== address({ ...NONE, sort: f.sort });
  return (
    <>
      <section className="lh">
        <div className="wrap">
          <div className="lt">
            <h1>Recipes</h1>
            <Link className="btn" href="/recipes/new">
              <Icon name="plus" />
              New recipe
            </Link>
          </div>
          <label className="find">
            <Icon name="search" />
            <span className="sr">Search recipes</span>
            <input
              id="lq"
              ref={box}
              type="search"
              placeholder="Search by dish or ingredient"
              autoComplete="off"
              maxLength={80}
              value={f.q}
              onChange={(e) => set({ q: e.target.value })}
            />
          </label>
          <div className="strip">
            <div className="by" role="group" aria-label="Browse by">
              <button aria-pressed={byCuisine} onClick={() => update({ browseBy: "cuisine" })}>
                By cuisine
              </button>
              <button aria-pressed={!byCuisine} onClick={() => update({ browseBy: "meal" })}>
                By meal
              </button>
            </div>
            <div
              className="side"
              id="side"
              ref={side}
              role="group"
              aria-label={byCuisine ? "Cuisine" : "Meal"}
            >
              <button aria-pressed={chosen === all} onClick={() => choose(all)}>
                <span className="pl all">
                  <Icon name="grid" />
                </span>
                <b>All</b>
                <span>{base.length}</span>
              </button>
              {strip.map((s) => (
                <button key={s.v} aria-pressed={chosen === s.v} onClick={() => choose(s.v)}>
                  {s.plate ? (
                    <Plate recipe={s.plate} small />
                  ) : (
                    <span className="pl all">
                      <Icon name="grid" />
                    </span>
                  )}
                  <b>{s.label}</b>
                  <span>{s.count}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
      <div className="wrap lb" ref={body}>
        <div id="plc">
          {(places.length > 1 || f.from) && (
            <div className="cchips" role="group" aria-label="Place" ref={chips}>
              {["", ...(places.length ? places : [f.from])].map((v) => (
                <button key={v} className="chip" aria-pressed={f.from === v} onClick={() => set({ from: v })}>
                  {v || (f.cui === "caribbean" ? "All islands" : "All")}
                </button>
              ))}
              {f.cui && (
                <Link className="link" href={`/cuisines/${f.cui}`}>
                  About {cuisineById(f.cui)?.name} food
                </Link>
              )}
            </div>
          )}
        </div>
        <div className="bar" id="bar">
          <span className="count" role="status">
            {recipeCount(out.length)}
          </span>
          {byCuisine ? (
            <Choice
              label="Meal"
              value={f.cat}
              onChange={(cat) => set({ cat })}
              options={[["All", "Any meal"], ...CATS.map((c): [string, string] => [c, c])]}
            />
          ) : (
            <Choice
              label="Cuisine"
              value={f.cui}
              onChange={(cui) => set({ cui, from: "" })}
              options={[
                ["", "Any cuisine"],
                ...liveCuisines(recipes).map((c): [string, string] => [c.id, c.name]),
              ]}
            />
          )}
          <Choice
            label="Time"
            value={String(f.time)}
            onChange={(v) => set({ time: +v })}
            options={[
              ["0", "Any time"],
              ["30", "30 min or less"],
              ["60", "1 hour or less"],
            ]}
          />
          <Choice
            label="Difficulty"
            value={String(f.level)}
            onChange={(v) => set({ level: +v })}
            options={[
              ["0", "Any level"],
              ["1", "Easy"],
              ["2", "Medium"],
              ["3", "Hard"],
            ]}
          />
          <Choice
            label="Sort by"
            value={f.sort}
            onChange={(v) => set({ sort: v as Filters["sort"] })}
            options={[
              ["new", "Newest"],
              ["time", "Quickest"],
              ["az", "A to Z"],
            ]}
          />
          <span className="seg" role="group" aria-label="Layout">
            <button aria-pressed={view === "grid"} aria-label="Grid" onClick={() => update({ view: "grid" })}>
              <Icon name="grid" />
            </button>
            <button aria-pressed={view === "list"} aria-label="List" onClick={() => update({ view: "list" })}>
              <Icon name="list" />
            </button>
          </span>
        </div>
        <div id="res">
          {out.length ? (
            view === "list" ? (
              <div className="rows" key="list" ref={results}>
                {out.map((r) => (
                  <RecipeRow key={r.id} recipe={r} />
                ))}
              </div>
            ) : (
              <div className="tiles" key="grid" ref={results}>
                {out.map((r) => (
                  <RecipeTile key={r.id} recipe={r} travels />
                ))}
              </div>
            )
          ) : filtered ? (
            <Empty
              icon="plate"
              title="No recipes match"
              text={`${f.q ? `Nothing here uses “${f.q}” with these filters. ` : ""}Clear the filters to see everything again, or add the recipe yourself.`}
            >
              <div className="pair">
                <button className="btn" onClick={() => set({ ...NONE, sort: f.sort })}>
                  Clear filters
                </button>
                <Link className="btn ghost" href="/recipes/new">
                  Add a recipe
                </Link>
              </div>
            </Empty>
          ) : (
            <Empty icon="book" title="Your cookbook is empty" text="Start with the dish you cook most often.">
              <Link className="btn" href="/recipes/new">
                Add a recipe
              </Link>
            </Empty>
          )}
        </div>
      </div>
    </>
  );
}

function Choice({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: [string, string][];
  onChange: (v: string) => void;
}) {
  return (
    <span className="sel">
      <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([v, t]) => (
          <option key={v} value={v}>
            {t}
          </option>
        ))}
      </select>
    </span>
  );
}
