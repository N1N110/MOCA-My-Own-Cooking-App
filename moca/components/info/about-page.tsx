"use client";

import Link from "next/link";
import { liveCuisines, recipeCount } from "@/lib/recipes";
import { useMoca } from "@/lib/store";
import { Icon } from "@/components/shared/icon";
import { Trio } from "@/components/shared/recipe-bits";

const DOES = [
  [
    "globe",
    "Shows you the kitchen first",
    "Every cuisine tells you its flavours, its heat and a good first dish, so you know what you’re getting into.",
  ],
  [
    "plus",
    "Fits the table",
    "Change the servings and every amount follows, rounded to something you can measure. The original is never touched.",
  ],
  [
    "clock",
    "Cooks beside you",
    "One step at a time, in type you can read from across the counter, with timers that keep running while you move on.",
  ],
  [
    "heart",
    "Holds your own recipes",
    "Add the dishes your family makes, with your photos and your words, and sort them into collections.",
  ],
];

export function AboutPage() {
  const { recipes } = useMoca();
  const trio = ["jerk-chicken", "enchiladas-rojas", "soup-joumou"].flatMap(
    (id) => recipes.find((r) => r.id === id) ?? [],
  );
  return (
    <article className="wrap ab">
      <div className="abt">
        <h1>My Own Cooking App</h1>
        <p>
          MOCA is a cookbook you fill yourself, and a calm screen to cook from. It keeps recipes in one place,
          fits them to the people at the table and walks you through them one step at a time.
        </p>
        <p>
          It opens with {recipeCount(recipes.length)} from {liveCuisines(recipes).length} cuisines. The
          Caribbean gets the most room, because each island cooks its own way.
        </p>
        <div className="go">
          <Link className="btn" href="/recipes">
            Browse recipes
          </Link>
          <Link className="btn ghost" href="/recipes/new">
            Add your own
          </Link>
        </div>
      </div>
      <Trio recipes={trio.length === 3 ? trio : recipes.slice(0, 3)} />
      <ul className="abd">
        {DOES.map(([icon, title, text]) => (
          <li key={title} className="sheet">
            <Icon name={icon} />
            <h2>{title}</h2>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}
