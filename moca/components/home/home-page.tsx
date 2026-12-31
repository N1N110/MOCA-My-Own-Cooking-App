"use client";

import Link from "next/link";
import { useRef } from "react";
import { calm, useScrollMotion } from "@/lib/motion";
import { toneOf } from "@/lib/data/photo-tones";
import { coverOf, inCuisine, liveCuisines, newest, recipeCount, wheelList } from "@/lib/recipes";
import { useMoca } from "@/lib/store";
import { CATS, type Recipe } from "@/lib/types";
import { Icon } from "@/components/shared/icon";
import { Level, MiniRecipe, Photo, RecipeTile, TotalTime } from "@/components/shared/recipe-bits";
import { DishWheel } from "./dish-wheel";
import { Greeting } from "./greeting";
import { LiveDemos } from "./live-demos";

export function HomePage() {
  const { recipes, viewed } = useMoca();
  const dishes = wheelList(recipes);
  const seen = viewed.flatMap((id) => recipes.find((r) => r.id === id) ?? []).slice(0, 4);
  useScrollMotion();
  return (
    <>
      {dishes.length > 0 && <DishWheel key={dishes.map((r) => r.id).join()} dishes={dishes} />}
      <Greeting />
      <section className="s wrap" style={{ paddingBottom: 0 }}>
        <div className="sh">
          <h2>Where are we eating tonight?</h2>
          <Link className="link" href="/cuisines">
            Compare all cuisines
          </Link>
        </div>
        <div className="cuis">
          {liveCuisines(recipes).map((c, i) => {
            const cover = coverOf(c, recipes);
            return (
              <Link key={c.id} href={`/cuisines/${c.id}`}>
                {cover && <Photo recipe={cover} wide="(max-width: 760px) 60vw, 420px" />}
                <span className="cap" style={cover && toneOf(cover)}>
                  <span className="h">{c.name}</span>
                  {i < 2 && <span className="ln">{c.line}</span>}
                  <span>{recipeCount(inCuisine(recipes, c.id).length)}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>
      <section className="s wrap">
        <div className="sh">
          <h2>Pick a meal</h2>
        </div>
        <div className="cats">
          {CATS.map((cat) => {
            const cover = recipes.find((r) => r.cat === cat && r.img && r.id !== dishes[0]?.id);
            return (
              <Link key={cat} href={`/recipes?cat=${cat}`}>
                {cover && <Photo recipe={cover} wide="(max-width: 760px) 60vw, 420px" />}
                <span className="cap" style={cover && toneOf(cover)}>
                  <span className="h">{cat}</span>
                  {recipeCount(recipes.filter((r) => r.cat === cat).length)}
                </span>
              </Link>
            );
          })}
        </div>
      </section>
      {recipes.length > 0 && <RecentlyAdded recipes={newest(recipes).slice(0, 8)} />}
      {seen.length > 0 && <BackToWhereYouWere recipes={seen} />}
      <section className="s wrap about">
        <div className="top">
          <h2 className="big">What MOCA does for you</h2>
          <p>
            A cookbook you fill yourself, and a calm screen to cook from. Each part below is live, so try it
            here before you use it with wet hands.
          </p>
        </div>
        <div id="exs">
          <LiveDemos />
        </div>
      </section>
    </>
  );
}

function RecentlyAdded({ recipes }: { recipes: Recipe[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const slide = (d: number) =>
    rail.current?.scrollBy({
      left: d * rail.current.clientWidth * 0.8,
      behavior: calm() ? "auto" : "smooth",
    });
  return (
    <section className="wrap" style={{ paddingBottom: "clamp(48px,6vw,84px)" }}>
      <div className="sh">
        <h2>Recently added</h2>
        <div>
          <button className="ib" onClick={() => slide(-1)} aria-label="Previous recipes">
            <Icon name="left" />
          </button>
          <button className="ib" onClick={() => slide(1)} aria-label="More recipes">
            <Icon name="right" />
          </button>
        </div>
      </div>
      <div
        className="rail"
        id="rail"
        ref={rail}
        tabIndex={0}
        role="group"
        aria-label="Recently added recipes"
      >
        {recipes.map((r) => (
          <RecipeTile key={r.id} recipe={r} />
        ))}
      </div>
    </section>
  );
}

function BackToWhereYouWere({ recipes: [last, ...rest] }: { recipes: Recipe[] }) {
  return (
    <section className="s recent">
      <div className="wrap">
        <div className="sh">
          <h2>Back to where you were</h2>
          <Link className="link" href="/recipes">
            All recipes
          </Link>
        </div>
        <div className="g">
          <article className="lead">
            <Photo recipe={last} wide="(max-width: 1000px) 96vw, 760px" />
            <div className="cap" style={toneOf(last)}>
              <h3>
                <Link href={`/recipes/${last.id}`}>{last.title}</Link>
              </h3>
              <p>{last.desc}</p>
              <div className="meta">
                <TotalTime recipe={last} />
                <Level n={last.level} />
              </div>
            </div>
          </article>
          <div className="minis">
            {rest.map((r) => (
              <MiniRecipe key={r.id} recipe={r} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
