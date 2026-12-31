"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { lastLibrary } from "@/lib/last-library";
import { CREDITS } from "@/lib/data/photo-credits";
import { cuisineName, cuisineOf, duration, kitchenTime, waitName } from "@/lib/recipes";
import { yieldText } from "@/lib/scale";
import { deleteRecipe, markViewed, setServings, useMoca, useReady } from "@/lib/store";
import { LEVELS, type Recipe } from "@/lib/types";
import { useBodyClass } from "@/lib/hooks/use-body-class";
import { useTitle } from "@/lib/hooks/use-title";
import { Ask, toast } from "@/components/shared/feedback";
import { Icon } from "@/components/shared/icon";
import {
  FavoriteButton,
  Ingredients,
  Photo,
  ServingStepper,
  Travels,
  useServings,
} from "@/components/shared/recipe-bits";
import { PickCollections } from "./collections";
import { Method } from "./method";
import { MissingRecipe } from "./missing-recipe";

export function RecipePage({ id }: { id: string }) {
  const r = useMoca().recipes.find((x) => x.id === id);
  const ready = useReady();
  if (r) return <Details key={r.id} recipe={r} />;
  return ready ? <MissingRecipe /> : null;
}

function Details({ recipe: r }: { recipe: Recipe }) {
  const { k } = useServings(r);
  const router = useRouter();
  const [asking, setAsking] = useState<"collections" | "delete" | null>(null);
  const cook = `/recipes/${r.id}/cook`;
  const credit = r.art ? undefined : CREDITS[r.img];
  useBodyClass("has-start");
  useTitle(r.title);
  useEffect(() => {
    markViewed(r.id);
  }, [r.id]);

  function remove() {
    const undo = deleteRecipe(r);
    router.push(lastLibrary());
    toast("Recipe deleted", "Undo", undo, 9000);
  }
  return (
    <article className="rp">
      <div className="wrap rh">
        <div className="crumb">
          <button className="link" onClick={() => router.push(lastLibrary())}>
            <Icon name="left" />
            Recipes
          </button>
          <div className="acts">
            <Link className="link" href={`/recipes/${r.id}/edit`}>
              <Icon name="edit" />
              Edit
            </Link>
            <button className="link" onClick={() => setAsking("delete")}>
              <Icon name="trash" />
              Delete
            </button>
          </div>
        </div>
        <div className="rt">
          <Origin recipe={r} />
          <h1>{r.title}</h1>
          <p>{r.desc}</p>
          <dl className="facts">
            <div>
              <dt>Time</dt>
              <dd>{duration(kitchenTime(r))}</dd>
            </div>
            <div>
              <dt>Prep</dt>
              <dd>{duration(r.prep)}</dd>
            </div>
            <div>
              <dt>Cooking</dt>
              <dd>{duration(r.cook)}</dd>
            </div>
            {r.rest > 0 && (
              <div>
                <dt>{waitName(r)}</dt>
                <dd>{duration(r.rest)}</dd>
              </div>
            )}
            <div>
              <dt>Difficulty</dt>
              <dd>{LEVELS[r.level]}</dd>
            </div>
          </dl>
          <div className="go">
            <Link className="btn" href={cook}>
              <Icon name="play" />
              Start cooking
            </Link>
            <FavoriteButton recipe={r} />
            <button className="btn ghost bk" onClick={() => setAsking("collections")}>
              <Icon name="book" />
              Collections
            </button>
          </div>
        </div>
        <Travels recipe={r}>
          <Photo recipe={r} big alt={r.title} />
        </Travels>
        {r.art ? (
          <span className="artn">Illustration</span>
        ) : (
          credit && (
            <a className="artn" href={credit[3]} target="_blank" rel="noopener">
              Photo: {credit[0]}, {credit[1]}
            </a>
          )
        )}
      </div>
      <div className="wrap body">
        <section className="panel" tabIndex={-1}>
          <div className="dh">
            <h2>Ingredients</h2>
            <ServingStepper recipe={r} />
          </div>
          <Ingredients list={r.ing} k={k} />
          {k !== 1 && (
            <p className="note">
              Scaled from {yieldText(r.serves, r.unit)}. Cooking times are written for the original amount, so
              check a little {k > 1 ? "later" : "earlier"}.{" "}
              <button className="inl" onClick={() => setServings(r, null)}>
                Reset
              </button>
            </p>
          )}
        </section>
        <section className="sheet">
          <Method recipe={r} k={k} />
          <Link className="btn endcook" href={cook}>
            <Icon name="play" />
            Cook this step by step
          </Link>
        </section>
      </div>
      <div className="startbar">
        <Link className="btn" href={cook}>
          <Icon name="play" />
          Start cooking
        </Link>
      </div>
      {asking === "collections" && <PickCollections recipe={r} onClose={() => setAsking(null)} />}
      {asking === "delete" && (
        <Ask
          title="Delete this recipe?"
          text={`${r.title} will be removed from your cookbook.`}
          yes="Delete recipe"
          onYes={remove}
          onClose={() => setAsking(null)}
        />
      )}
    </article>
  );
}

function Origin({ recipe: r }: { recipe: Recipe }) {
  const cuisine = cuisineName(r);
  if (!r.from) return null;
  if (!cuisine) return <span className="orig">{r.from}</span>;
  return (
    <Link className="inl orig" href={`/cuisines/${cuisineOf(r)}?from=${encodeURIComponent(r.from)}`}>
      {r.from === cuisine ? r.from : `${r.from}, ${cuisine}`}
    </Link>
  );
}
