"use client";

import Link from "next/link";
import { useState } from "react";
import { toneOf } from "@/lib/photo-tones";
import { total } from "@/lib/recipes";
import { amount } from "@/lib/scale";
import { useMoca } from "@/lib/store";
import type { Recipe } from "@/lib/types";
import { Ingredients, Photo, ServingStepper, useServings } from "../recipe-bits";

/** What MOCA does, shown with working pieces of the app rather than pictures of it. */
export function LiveDemos() {
  const { recipes } = useMoca();
  const find = (id: string) => recipes.find((r) => r.id === id) ?? recipes[0];
  if (!recipes.length)
    return (
      <div className="ex">
        <div className="txt">
          <h3>Start with one recipe</h3>
          <p>Add the dish you cook most often. Everything else here works from what you save.</p>
          <Link className="link" href="/recipes/new">
            Add a recipe
          </Link>
        </div>
      </div>
    );
  return (
    <>
      <KeepDemo recipe={find("tarta-de-santiago")} />
      <FindDemo />
      <ServeDemo recipe={find("green-spaghetti")} />
      <CookDemo recipe={find("shakshouka")} />
    </>
  );
}

function KeepDemo({ recipe: r }: { recipe: Recipe }) {
  return (
    <div className="ex">
      <div className="txt">
        <h3>Keep every recipe in one place</h3>
        <p>
          Write down the dish your grandmother never measured, or the one you keep looking up. Add a photo,
          the ingredients and the steps in your own words. Change it whenever you learn something, and it
          stays organised by meal.
        </p>
        <Link className="link" href="/recipes/new">
          Add a recipe
        </Link>
      </div>
      <div className="demo shot">
        <Photo recipe={r} wide="(max-width: 900px) 94vw, 640px" alt={r.title} />
        <div className="slip" style={toneOf(r)}>
          <div className="h">{r.title}</div>
          <ul>
            {r.ing.slice(0, 3).map((g) => (
              <li key={g.id}>
                <b>{amount(g.q, g.u)}</b>
                {g.n}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function FindDemo() {
  const { recipes, favorites } = useMoca();
  const [by, setBy] = useState("fast");
  const quick: [string, string, (r: Recipe) => boolean][] = [
    ["fast", "30 minutes or less", (r) => total(r) <= 30],
    ["easy", "Easy", (r) => r.level === 1],
    ["saved", "Saved", (r) => favorites.includes(r.id)],
  ];
  const hits = recipes.filter(quick.find((q) => q[0] === by)![2]).slice(0, 3);
  return (
    <div className="ex">
      <div className="txt">
        <h3>Find dinner before you’re starving</h3>
        <p>
          Search by dish or by what’s in the fridge, because ingredients count as search words too. Then
          narrow it down by meal, place, time or difficulty. Tap the heart on anything you’d cook again and it
          waits for you under Saved.
        </p>
        <Link className="link" href="/recipes">
          Browse the library
        </Link>
      </div>
      <div className="demo m">
        <div className="quick">
          {quick.map(([id, label]) => (
            <button key={id} className="chip" aria-pressed={by === id} onClick={() => setBy(id)}>
              {label}
            </button>
          ))}
        </div>
        <div className="three">
          {hits.length ? (
            hits.map((r) => (
              <Link key={r.id} href={`/recipes/${r.id}`}>
                <Photo recipe={r} />
                {r.title}
              </Link>
            ))
          ) : (
            <p>Nothing here yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}

function ServeDemo({ recipe: r }: { recipe: Recipe }) {
  const { k } = useServings(r);
  return (
    <div className="ex">
      <div className="txt">
        <h3>Cook for two, or for ten</h3>
        <p>
          Change the number of servings and every quantity follows, rounded to amounts you can actually
          measure. MOCA remembers the number, so Cook Mode shows the scaled amounts as well.
        </p>
        <Link className="link" href={`/recipes/${r.id}`}>
          Open this recipe
        </Link>
      </div>
      <div className="demo">
        <div className="dh">
          <span className="h">{r.title}</span>
          <ServingStepper recipe={r} />
        </div>
        <Ingredients list={r.ing.slice(0, 5)} k={k} />
      </div>
    </div>
  );
}

function CookDemo({ recipe: r }: { recipe: Recipe }) {
  const [at, setAt] = useState(0);
  const step = Math.min(at, r.steps.length - 1);
  const last = step === r.steps.length - 1;
  return (
    <div className="ex">
      <div className="txt">
        <h3>One step at a time</h3>
        <p>
          Cook Mode clears everything else away. You see a single instruction in type you can read from across
          the counter, with only the ingredients that step needs. Start a timer from the step itself, run
          several at once, and they keep counting while you move on. The screen stays awake where your browser
          allows it.
        </p>
        <Link className="link" href={`/recipes/${r.id}/cook`}>
          Try Cook Mode
        </Link>
      </div>
      <div className="demo d dark">
        <div className="bars">
          {r.steps.map((s, i) => (
            <i key={s.id} className={i <= step ? "on" : undefined} />
          ))}
        </div>
        <p className="say">{r.steps[step].x}</p>
        <div className="pair">
          <button
            className="btn ghost"
            disabled={!step}
            style={step ? undefined : { opacity: 0.4 }}
            onClick={() => setAt(step - 1)}
          >
            Back
          </button>
          <button className="btn green" onClick={() => setAt(last ? 0 : step + 1)}>
            {last ? "Start again" : "Next step"}
          </button>
        </div>
      </div>
    </div>
  );
}
