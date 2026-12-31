"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useFlow } from "@/lib/flow";
import { useState } from "react";
import { coverOf, cuisineById, inCuisine, liveCuisines, newest, placesIn, trioOf } from "@/lib/recipes";
import { useMoca } from "@/lib/store";
import { CATS, type Recipe } from "@/lib/types";
import { Icon } from "../icon";
import { Empty, Heat, Plate, RecipeTile, Trio } from "../recipe-bits";
import { CaribbeanMap } from "./caribbean-map";

/** Reads ?from=Haiti, so a recipe can open its cuisine at the right place. */
export function CuisineFromUrl({ id }: { id: string }) {
  const from = useSearchParams().get("from") ?? "";
  return <CuisinePage key={from} id={id} from={from} />;
}

export function CuisinePage({ id, from = "" }: { id: string; from?: string }) {
  const { recipes } = useMoca();
  const c = cuisineById(id)!;
  const list = newest(inCuisine(recipes, id));
  const caribbean = id === "caribbean";
  const first = recipes.find((r) => r.id === c.first);
  if (!list.length)
    return (
      <div className="wrap s">
        <Empty icon="plate" title={`No ${c.name} dishes yet`} text="Add one, and this kitchen opens again.">
          <Link className="btn" href="/recipes/new">
            Add a recipe
          </Link>
        </Empty>
      </div>
    );
  return (
    <article className="cp">
      <div className="wrap cph">
        <Link className="link crumbk" href="/cuisines">
          <Icon name="left" />
          Cuisines
        </Link>
        <div className="cpt">
          <h1>{c.name}</h1>
          <p>{c.intro}</p>
          <dl>
            <div>
              <dt>Flavours</dt>
              <dd>{c.taste}</dd>
            </div>
            <div>
              <dt>Keep in the cupboard</dt>
              <dd>{c.keep}</dd>
            </div>
            <div>
              <dt>Heat</dt>
              <dd>
                <Heat n={c.heat} />
              </dd>
            </div>
            {first && (
              <div>
                <dt>Good first dish</dt>
                <dd>
                  <Link className="inl" href={`/recipes/${first.id}`}>
                    {first.title}
                  </Link>
                </dd>
              </div>
            )}
          </dl>
        </div>
        <Trio recipes={trioOf(c, recipes)} />
      </div>
      {caribbean && (
        <section className="wrap cpm">
          <div className="sh">
            <h2>Pick an island</h2>
          </div>
          <div className="isles" id="isles">
            <CaribbeanMap recipes={list} start={from} />
          </div>
        </section>
      )}
      <section className="wrap cpl">
        <div className="sh">
          <h2>{caribbean ? "Every Caribbean dish" : "The dishes"}</h2>
        </div>
        <Dishes list={list} byMeal={caribbean} start={caribbean ? "" : from} />
      </section>
      <nav className="wrap cpn" aria-label="Other cuisines">
        <h2>Try another kitchen</h2>
        <div>
          {liveCuisines(recipes)
            .filter((x) => x.id !== id)
            .map((x) => {
              const cover = coverOf(x, recipes);
              return (
                <Link key={x.id} href={`/cuisines/${x.id}`}>
                  {cover && <Plate recipe={cover} small />}
                  <b>{x.name}</b>
                </Link>
              );
            })}
        </div>
      </nav>
    </article>
  );
}

/** Narrowed by country where there are several, and by meal where there is one. The Caribbean has its map for places. */
function Dishes({ list, byMeal, start }: { list: Recipe[]; byMeal: boolean; start: string }) {
  const [picked, setPicked] = useState(start);
  const places = placesIn(list);
  const meals = byMeal || places.length < 2;
  const options: string[] = meals ? CATS.filter((x) => list.some((r) => r.cat === x)) : places;
  const on = options.includes(picked) ? picked : "";
  const fits = (r: Recipe, v: string) => !v || (meals ? r.cat : r.from) === v;
  const tiles = useFlow<HTMLDivElement>(on);
  return (
    <div id="cpg">
      <div className="cchips" role="group" aria-label="Narrow it down">
        {["", ...options].map((v) => (
          <button key={v} className="chip" aria-pressed={on === v} onClick={() => setPicked(v)}>
            {v || "All"}
            <span>{list.filter((r) => fits(r, v)).length}</span>
          </button>
        ))}
      </div>
      <div className="tiles" ref={tiles}>
        {list
          .filter((r) => fits(r, on))
          .map((r) => (
            <RecipeTile key={r.id} recipe={r} travels />
          ))}
      </div>
    </div>
  );
}
