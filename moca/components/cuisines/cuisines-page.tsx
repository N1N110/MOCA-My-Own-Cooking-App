"use client";

import Link from "next/link";
import { inCuisine, liveCuisines, placesIn, recipeCount, trioOf } from "@/lib/recipes";
import { useMoca } from "@/lib/store";
import { Heat, Trio } from "@/components/shared/recipe-bits";

export function CuisinesPage() {
  const { recipes } = useMoca();
  return (
    <div className="wrap cx">
      <h1>Cuisines</h1>
      <p className="lead2">
        Each kitchen has its own flavours and its own idea of dinner. See what you’re getting into, then pick
        a dish.
      </p>
      <div className="cxs">
        {liveCuisines(recipes).map((c) => {
          const list = inCuisine(recipes, c.id);
          const places = placesIn(list).length;
          return (
            <article className="cxr" key={c.id}>
              <Trio recipes={trioOf(c, recipes)} />
              <div className="cxt">
                <h2>
                  <Link href={`/cuisines/${c.id}`}>{c.name}</Link>
                </h2>
                <p>{c.line}</p>
                <div className="meta">
                  <span>
                    {recipeCount(list.length)}
                    {places > 1 && ` from ${places} ${c.id === "caribbean" ? "islands" : "countries"}`}
                  </span>
                  <Heat n={c.heat} />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
